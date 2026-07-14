import mangoModel from "../models/mangoModel.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import orderModel from "../models/orderModel.js"

const changeAvailability = async (req , res) => {
    try {
        const { mangoId, docId } = req.body
        const targetId = mangoId || docId

        if (!targetId) {
            return res.json({ success: false, message: 'Product ID is missing' })
        }

        const mangoData = await mangoModel.findById(targetId)
        if (!mangoData) {
            return res.json({ success: false, message: 'Product not found' })
        }

        await mangoModel.findByIdAndUpdate(targetId, { available: !mangoData.available })
        res.json({ success: true, message: 'Availability Changed' })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

const mangoList = async (req, res) => {
    try {
        const mangoes = await mangoModel.find({}).select(['-password', '-email'])
        res.json({ success: true, mangoes })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// API for Seller/Farm Login
const loginSeller = async (req, res) => {
    try {
        const { email, password } = req.body
        const seller = await mangoModel.findOne({ email })

        if (!seller) {
            return res.json({ success: false, message: 'Invalid credentials' })
        }

        const isMatch = await bcrypt.compare(password, seller.password)

        if (isMatch) {
            const token = jwt.sign({ id: seller._id }, process.env.JWT_SECRET)
            res.json({ success: true, token })
        } else {
            res.json({ success: false, message: 'Invalid credentials' }) 
        }
        
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message }) 
    }
}

// API to get Seller Orders for Seller panel
const ordersSeller = async (req, res) => {
    try {
        const { mangoId } = req.body
        const orders = await orderModel.find({ mangoId })
        res.json({ success: true, appointments: orders }) // keep key as 'appointments' to match frontend, or return as 'orders' and 'appointments'
        
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })        
    }
}

// API to mark order as completed by seller panel
const orderCompleted = async (req, res) => {
    try {
        const { mangoId, appointmentId } = req.body // backend middleware passes authenticated seller ID as mangoId

        const orderData = await orderModel.findById(appointmentId)

        if (orderData && orderData.mangoId === mangoId) {
            await orderModel.findByIdAndUpdate(appointmentId, { isCompleted: true })
            return res.json({ success: true, message: 'Order Completed' })
        } else {
            return res.json({ success: false, message: 'Mark Failed' })
        }
        
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })            
    }
}

// API to cancel order for seller panel
const orderCancel = async (req, res) => {
    try {
        const { mangoId, appointmentId } = req.body

        const orderData = await orderModel.findById(appointmentId)

        if (orderData && orderData.mangoId === mangoId) {
            await orderModel.findByIdAndUpdate(appointmentId, { cancelled: true })
            return res.json({ success: true, message: 'Order Cancelled' })
        } else {
            return res.json({ success: false, message: 'Cancellation Failed' })
        }
        
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })            
    }
}

// API to get dashboard data for seller panel
const sellerDashboard = async (req, res) => {
    try {
        const { mangoId } = req.body
        const orders = await orderModel.find({ mangoId })

        let earnings = 0
        orders.map((item) => {
            if (item.isCompleted || item.payment) {
                earnings += item.amount
            }
        })

        let customers = []
        orders.map((item) => {
            if (!customers.includes(item.userId)) {
                customers.push(item.userId)
            }
        })

        const dashData = {
            earnings,
            appointments: orders.length,
            patients: customers.length, // map customers to patients to match frontend expectations
            latestAppointments: orders.reverse().slice(0, 5)
        }

        res.json({ success: true, dashData })
        
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })            
    }
}

// API to get seller profile for seller panel
const sellerProfile = async (req, res) => {
    try {
        const { mangoId } = req.body
        const profileData = await mangoModel.findById(mangoId).select('-password')
        res.json({ success: true, profileData })
        
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })        
    }
}

// API to update seller profile data from seller panel
const updateSellerProfile = async (req, res) => {
    try {
        const { mangoId, price, address, available } = req.body
        await mangoModel.findByIdAndUpdate(mangoId, { price, address, available })
        res.json({ success: true, message: 'Profile Updated' })
        
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

export { 
    changeAvailability, 
    mangoList, 
    loginSeller, 
    ordersSeller, 
    orderCompleted, 
    orderCancel, 
    sellerDashboard, 
    sellerProfile, 
    updateSellerProfile 
}
