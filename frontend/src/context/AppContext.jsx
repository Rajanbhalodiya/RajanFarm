import { createContext, useEffect, useState } from "react";
import axios from 'axios'
import { toast } from 'react-toastify'

export const AppContext = createContext()

const AppContextProvider = (props) => {

    const currencySymbol = "₹"
    const backendUrl = import.meta.env.VITE_BACKEND_URL
    
    const [doctors,setDoctors] = useState([])
    const [token,setToken] = useState(localStorage.getItem('token')? localStorage.getItem('token') : false)
    const [userData,setUserData] = useState(false)


    const getDoctorsData = async() => {
        try {
            const {data} = await axios.get(backendUrl + '/api/mango/list')
            if (data.success) {
                // Normalize keys for seamless frontend property access
                const normalized = (data.mangoes || data.doctors).map(item => ({
                    ...item,
                    fees: item.price !== undefined ? item.price : item.fees,
                    speciality: item.category || item.speciality,
                    degree: item.grade || item.degree,
                    experience: item.weight || item.experience
                }))
                setDoctors(normalized)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    const loadUserProfile = async () => {
        try {
            const {data} = await axios.get(backendUrl + '/api/user/get-profile',{headers:{token}})
            if (data.success && data.userData) {
                setUserData(data.userData)
            } else {
                setToken(false)
                localStorage.removeItem('token')
                setUserData(false)
                if (data.message) {
                    toast.error(data.message)
                }
            }
        } catch (error) {
            console.log(error)
            if (error.response && (error.response.status === 401 || error.response.status === 403)) {
                setToken(false)
                localStorage.removeItem('token')
                setUserData(false)
            }
            toast.error(error.message)
        }
    }

    
    const value = {
        doctors, getDoctorsData,
        currencySymbol,
        token,setToken,
        backendUrl,
        userData,setUserData,
        loadUserProfile
    }

    useEffect(()=>{
        getDoctorsData()
    },[])

    useEffect(() => {
        if (token) {
            loadUserProfile()
        } else {
            setUserData(false)
        }
    }, [token])

    return(
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )

} 

export default AppContextProvider