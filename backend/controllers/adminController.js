import validator from "validator"
import bcrypt from 'bcrypt'
import { v2 as cloudinary } from "cloudinary"
import mangoModel from "../models/mangoModel.js"
import jwt from 'jsonwebtoken'
import orderModel from "../models/orderModel.js"
import userModel from "../models/userModel.js"
import { sendOrderCancellationEmail } from "../config/nodemailer.js"

// API for adding mango variety
const addMango = async (req,res) => {

    try {

        const { name, category, grade, weight, about, price } = req.body
        const imageFile = req.file

        // checking for all data to add mango
        if (!name || !category || !grade || !weight || !about || !price || !imageFile) {
            return res.json({success:false,message:"Missing Details"})
        }

        // Default values for fields no longer required in form
        const email = req.body.email || `mango-${Date.now()}@rajanfarm.com`
        const password = req.body.password || "rajanfarm12345"
        const address = req.body.address || JSON.stringify({line1: "Talala Gir Foothills", line2: "Gujarat, India"})

        // hashing password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        // upload image to cloudinary
        const imageUpload = await cloudinary.uploader.upload(imageFile.path, {resource_type:"image"})
        const imageUrl = imageUpload.secure_url
        
        const mangoData = {
            name,
            email,
            image:imageUrl,
            password:hashedPassword,
            category,
            grade,
            weight,
            about,
            price: Number(price),
            address:JSON.parse(address),
            date:Date.now()
        }

        const newMango = new mangoModel(mangoData)
        await newMango.save()

        res.json({success:true,message:"Mango Product Added"})

    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
    }

}

// API for admin Login
const loginAdmin = async (req,res) => {
    try {
        
        const {email,password} = req.body

        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {

            const token = jwt.sign(email+password,process.env.JWT_SECRET)
            res.json({success:true,token})

        } else {
            res.json({success:false,message:"Invalid credentials"})
        }
    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
    }
}


// API to get all mangoes list for admin panel
const allMangoes = async (req, res) => {
  try {
    const mangoes = await mangoModel.find({}).select('-password')
    res.json({ success: true, mangoes, doctors: mangoes }) 
  } catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })
  }
}


// API to get all orders list for admin panel
const ordersAdmin = async (req,res) => {

    try {

        const orders = await orderModel.find({})
        res.json({success:true, orders, appointments: orders})
        
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message }) 
    }
}

// API for orders cancellation
const orderCancel = async (req,res) => {
    try {

        const { appointmentId } = req.body // appointmentId maps to order ID

        const orderData = await orderModel.findById(appointmentId)

        await orderModel.findByIdAndUpdate(appointmentId,{cancelled:true})

        // releasing delivery slot
        const {mangoId, slotDate, slotTime} = orderData

        const mangoData = await mangoModel.findById(mangoId)

        let slots_booked = mangoData.slots_booked

        slots_booked[slotDate] = slots_booked[slotDate].filter(e => e !== slotTime)

        await mangoModel.findByIdAndUpdate(mangoId,{slots_booked})

        // Send order cancellation email asynchronously
        const isOnlinePayment = orderData.payment === true || orderData.paymentMethod === 'Online';
        let refundDate = '';
        if (isOnlinePayment) {
            // Mentioning refund date 7 days from cancellation
            refundDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            });
        }

        sendOrderCancellationEmail(orderData.userData.email, {
            userName: orderData.userData.name,
            orderId: orderData._id,
            productName: orderData.mangoData.name,
            amount: orderData.amount,
            isRefundable: isOnlinePayment,
            refundDate: refundDate
        }).catch(err => console.log('Error sending cancellation email:', err.message));

        res.json({success:true,message:'Order Cancelled'})
        
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });   
    }
}

//API to get dashboard data for admin panel
const adminDashboard = async (req,res) => {

    try {

        const mangoes = await mangoModel.find({})
        const users = await userModel.find({})
        const orders = await orderModel.find({})

        const dashData = {
            mangoes: mangoes.length,
            doctors: mangoes.length, // legacy compat
            orders: orders.length,
            appointments: orders.length, // legacy compat
            customers: users.length,
            patients: users.length, // legacy compat
            latestOrders: orders.reverse().slice(0,5),
            latestAppointments: orders.slice(0,5) // legacy compat
        }

        res.json({success:true,dashData})
        
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });      
    }
}

export {addMango,loginAdmin,allMangoes, ordersAdmin, orderCancel, adminDashboard}