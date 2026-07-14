import mongoose from "mongoose";    

const mangoSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique:true },
    password: { type: String, required: true },
    image: { type: String, required: true },
    category: { type: String, required: true },
    grade: { type: String, required: true },
    weight: { type: String, required: true },
    about: { type: String, required: true },
    available: { type: Boolean, default: true },
    price: { type: Number, required: true },
    address: { type: Object, required: true },
    date: { type: Date, required: true },
    slots_booked: { type: Object, default: {} }
}, { minimize: false })

const mangoModel = mongoose.models.mango || mongoose.model('mango', mangoSchema)

export default mangoModel
