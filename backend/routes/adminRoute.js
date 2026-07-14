import express from 'express'
import { addMango, allMangoes, loginAdmin, ordersAdmin, orderCancel, adminDashboard } from '../controllers/adminController.js'
import upload from '../middlewares/multer.js'
import authAdmin from '../middlewares/authAdmin.js'
import { changeAvailability } from '../controllers/mangoController.js'

const adminRouter = express.Router()

adminRouter.post('/add-mango', authAdmin, upload.single('image'), addMango)
adminRouter.post('/login', loginAdmin)
adminRouter.post('/all-mangoes', authAdmin, allMangoes)
adminRouter.post('/change-availability', authAdmin, changeAvailability)
adminRouter.get('/orders', authAdmin, ordersAdmin)
adminRouter.post('/cancel-order', authAdmin, orderCancel)
adminRouter.get('/dashboard', authAdmin, adminDashboard)

export default adminRouter