import express from 'express'
import { mangoList, loginSeller, ordersSeller, orderCompleted, orderCancel, sellerDashboard, sellerProfile, updateSellerProfile } from '../controllers/mangoController.js'
import authDoctor from '../middlewares/authDoctor.js' 

const mangoRouter = express.Router()

mangoRouter.get('/list', mangoList)
mangoRouter.post('/login', loginSeller)
mangoRouter.get('/appointments', authDoctor, ordersSeller)
mangoRouter.post('/complete-appointment', authDoctor, orderCompleted)
mangoRouter.post('/cancel-appointment', authDoctor, orderCancel)
mangoRouter.get('/dashboard', authDoctor, sellerDashboard)
mangoRouter.get('/profile', authDoctor, sellerProfile)
mangoRouter.post('/update-profile', authDoctor, updateSellerProfile)

export default mangoRouter
