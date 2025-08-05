import express from 'express'
// ✅ 1. IMPORT THE NEW 'deductCredit' FUNCTION
import { registerUser, loginUser, userCredits, deductCredit } from '../controller/userController.js'
import userAuth from '../middlewares/auth.js'

const userRouter = express.Router()

userRouter.post('/register', registerUser)
userRouter.post('/login', loginUser)
userRouter.get('/credits', userAuth, userCredits)

// ✅ 2. ADD THE NEW ROUTE FOR DEDUCTING CREDITS
userRouter.post('/deduct-credit', userAuth, deductCredit)


export default userRouter