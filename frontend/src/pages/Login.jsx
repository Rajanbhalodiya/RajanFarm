import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const Login = () => {

  const navigate = useNavigate()
  const { token, setToken, backendUrl } = useContext(AppContext)

  const [state, setState] = useState('Sign Up')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const onSubmitHandler = async (event) => {
    event.preventDefault()

    try {
      if (state === 'Sign Up') {
        const { data } = await axios.post(backendUrl + '/api/user/register', { name, email, password, phone })

        if (data.success) {
          localStorage.setItem('token', data.token)
          setToken(data.token)
          toast.success("Account Created Successfully!")
        } else {
          toast.error(data.message)
        }
      } else if (state === 'Login') {
        const { data } = await axios.post(backendUrl + '/api/user/login', { email, password })

        if (data.success) {
          localStorage.setItem('token', data.token)
          setToken(data.token)
          toast.success("Welcome Back!")
        } else {
          toast.error(data.message)
        }
      } else if (state === 'Forgot Password') {
        const { data } = await axios.post(backendUrl + '/api/user/forgot-password', { email })

        if (data.success) {
          toast.success(data.message)
          setState('Verify OTP')
        } else {
          toast.error(data.message)
        }
      } else if (state === 'Verify OTP') {
        const { data } = await axios.post(backendUrl + '/api/user/verify-otp', { email, otp })

        if (data.success) {
          toast.success(data.message)
          setState('Reset Password')
        } else {
          toast.error(data.message)
        }
      } else if (state === 'Reset Password') {
        if (newPassword !== confirmPassword) {
          return toast.error("Passwords do not match")
        }
        if (newPassword.length < 8) {
          return toast.error("Password must be at least 8 characters")
        }
        const { data } = await axios.post(backendUrl + '/api/user/reset-password', { email, otp, newPassword })

        if (data.success) {
          toast.success(data.message)
          setPassword('')
          setOtp('')
          setNewPassword('')
          setConfirmPassword('')
          setState('Login')
        } else {
          toast.error(data.message)
        }
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if (token) {
      navigate('/')
    }
  }, [token])

  return (
    <form onSubmit={onSubmitHandler} className='min-h-[70vh] flex items-center justify-center py-10 animate-fade-in'>
      <div className='bg-white border border-stone-200/80 p-8 sm:p-10 rounded-3xl w-full max-w-md shadow-lg flex flex-col gap-5'>
        
        <div className='text-center'>
          <h2 className='text-3xl font-extrabold text-stone-900 font-serif-display'>
            {state === 'Forgot Password' ? 'Reset Password' : state}
          </h2>
          <p className='text-stone-400 text-sm mt-1'>
            {state === 'Sign Up' && 'Create an account to start pre-booking mango boxes.'}
            {state === 'Login' && 'Login to check your order details.'}
            {state === 'Forgot Password' && 'Enter your email to verify your login ID.'}
            {state === 'Verify OTP' && `We sent a 6-digit OTP to ${email}`}
            {state === 'Reset Password' && 'Create a strong new password for your account.'}
          </p>
        </div>

        {state === 'Sign Up' && (
          <>
            <div className='w-full'>
              <label className='text-stone-600 text-xs font-bold uppercase tracking-wider'>Full Name</label>
              <input 
                onChange={(e) => setName(e.target.value)} 
                value={name} 
                className='border border-stone-200 focus:border-primary/50 focus:ring-1 focus:ring-primary rounded-xl w-full p-3 mt-1 text-sm bg-stone-50 focus:outline-none' 
                type="text" 
                required 
              />
            </div>
            <div className='w-full'>
              <label className='text-stone-600 text-xs font-bold uppercase tracking-wider'>Phone Number</label>
              <input 
                onChange={(e) => setPhone(e.target.value)} 
                value={phone} 
                className='border border-stone-200 focus:border-primary/50 focus:ring-1 focus:ring-primary rounded-xl w-full p-3 mt-1 text-sm bg-stone-50 focus:outline-none' 
                type="tel" 
                placeholder="e.g. +91 9876543210"
                required 
              />
            </div>
          </>
        )}

        {(state === 'Sign Up' || state === 'Login' || state === 'Forgot Password') && (
          <div className='w-full'>
            <label className='text-stone-600 text-xs font-bold uppercase tracking-wider'>Email Address</label>
            <input 
              onChange={(e) => setEmail(e.target.value)} 
              value={email} 
              className='border border-stone-200 focus:border-primary/50 focus:ring-1 focus:ring-primary rounded-xl w-full p-3 mt-1 text-sm bg-stone-50 focus:outline-none' 
              type="email" 
              required 
            />
          </div>
        )}

        {(state === 'Sign Up' || state === 'Login') && (
          <div className='w-full'>
            <div className='flex justify-between items-center'>
              <label className='text-stone-600 text-xs font-bold uppercase tracking-wider'>Password</label>
              {state === 'Login' && (
                <span 
                  onClick={() => setState('Forgot Password')} 
                  className='text-primary text-xs underline cursor-pointer hover:text-amber-600 transition-colors font-medium'
                >
                  Forgot Password?
                </span>
              )}
            </div>
            <input 
              onChange={(e) => setPassword(e.target.value)} 
              value={password} 
              className='border border-stone-200 focus:border-primary/50 focus:ring-1 focus:ring-primary rounded-xl w-full p-3 mt-1 text-sm bg-stone-50 focus:outline-none' 
              type="password" 
              required 
            />
          </div>
        )}

        {state === 'Verify OTP' && (
          <div className='w-full'>
            <label className='text-stone-600 text-xs font-bold uppercase tracking-wider'>Verification Code (OTP)</label>
            <input 
              onChange={(e) => setOtp(e.target.value)} 
              value={otp} 
              className='border border-stone-200 focus:border-primary/50 focus:ring-1 focus:ring-primary rounded-xl w-full p-3 mt-1 text-sm bg-stone-50 focus:outline-none text-center tracking-widest font-mono text-lg font-bold' 
              type="text" 
              placeholder="000000"
              maxLength={6}
              required 
            />
          </div>
        )}

        {state === 'Reset Password' && (
          <>
            <div className='w-full'>
              <label className='text-stone-600 text-xs font-bold uppercase tracking-wider'>New Password</label>
              <input 
                onChange={(e) => setNewPassword(e.target.value)} 
                value={newPassword} 
                className='border border-stone-200 focus:border-primary/50 focus:ring-1 focus:ring-primary rounded-xl w-full p-3 mt-1 text-sm bg-stone-50 focus:outline-none' 
                type="password" 
                placeholder="Minimum 8 characters"
                required 
              />
            </div>
            <div className='w-full'>
              <label className='text-stone-600 text-xs font-bold uppercase tracking-wider'>Confirm New Password</label>
              <input 
                onChange={(e) => setConfirmPassword(e.target.value)} 
                value={confirmPassword} 
                className='border border-stone-200 focus:border-primary/50 focus:ring-1 focus:ring-primary rounded-xl w-full p-3 mt-1 text-sm bg-stone-50 focus:outline-none' 
                type="password" 
                placeholder="Confirm new password"
                required 
              />
            </div>
          </>
        )}

        <button className='w-full bg-primary hover:bg-primary/95 text-white font-bold py-3.5 rounded-xl shadow-md transition-all hover:scale-[1.01] transform mt-2'>
          {state === 'Sign Up' && 'Create Account'}
          {state === 'Login' && 'Login'}
          {state === 'Forgot Password' && 'Verify Email'}
          {state === 'Verify OTP' && 'Verify OTP'}
          {state === 'Reset Password' && 'Reset Password'}
        </button>

        <div className='text-center text-sm text-stone-500 mt-2'>
          {state === 'Sign Up' && (
            <p>Already have an account? <span className='text-primary underline font-semibold cursor-pointer' onClick={() => setState('Login')}>Login here</span></p>
          )}
          {state === 'Login' && (
            <p>New to Rajan Farm? <span className='text-primary underline font-semibold cursor-pointer' onClick={() => setState('Sign Up')}>Create an account</span></p>
          )}
          {(state === 'Forgot Password' || state === 'Verify OTP' || state === 'Reset Password') && (
            <p>Remember your password? <span className='text-primary underline font-semibold cursor-pointer' onClick={() => setState('Login')}>Back to Login</span></p>
          )}
        </div>

      </div>
    </form>
  )
}

export default Login