import { createContext, useState } from "react";
import axios from 'axios'
import {toast} from 'react-toastify'

export const AdminContext = createContext()

const AdminContextProvider = (props) => {

    const [aToken,setAToken] = useState(localStorage.getItem('aToken')? localStorage.getItem('aToken') : '')
    const [doctors,setDoctors] = useState([])
    const [appointments,setAppointments] = useState([])
    const [dashData, setDashData] = useState(false)

    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const handleAdminError = (data, error) => {
        if (data) {
            toast.error(data.message)
            if (data.message === "NOt Authorized Login Again" || (data.message && (data.message.includes("jwt") || data.message.includes("token")))) {
                setAToken('')
                localStorage.removeItem('aToken')
            }
        } else if (error) {
            toast.error(error.message)
            if (error.response && (error.response.status === 401 || error.response.status === 403)) {
                setAToken('')
                localStorage.removeItem('aToken')
            }
        }
    }

    const getAllDoctors = async () => {

        try {
            
            const {data} = await axios.post(backendUrl + '/api/admin/all-mangoes', {}, {headers : {aToken}})
            if (data.success) {
                const normalized = (data.mangoes || data.doctors).map(item => ({
                    ...item,
                    fees: item.price !== undefined ? item.price : item.fees,
                    speciality: item.category || item.speciality,
                    degree: item.grade || item.degree,
                    experience: item.weight || item.experience
                }))
                setDoctors(normalized)
            } else {
                handleAdminError(data, null)
            }
        } catch (error) {
            handleAdminError(null, error)
        }

    }

    const changeAvailability = async (docId) => {
        try {

            const { data } = await axios.post(backendUrl + '/api/admin/change-availability',{docId},{headers:{aToken}})
            if (data.success) {
                toast.success(data.message)
                getAllDoctors()
            } else {
                handleAdminError(data, null)
            }
        } catch (error) {
            handleAdminError(null, error)
        }
    }


    const getAllAppointments = async () => {

        try {

            const { data } = await axios.get(backendUrl+'/api/admin/orders',{headers:{aToken}})

            if (data.success) {
                setAppointments(data.orders || data.appointments)
            } else {
                handleAdminError(data, null)
            }
            
        } catch (error) {
            handleAdminError(null, error)
        }

    }

    const cancelAppointment = async (appointmentId) => {

        try {

            const {data} = await axios.post(backendUrl+'/api/admin/cancel-order',{appointmentId},{headers:{aToken}})

            if (data.success) {
                toast.success(data.message)
                getAllAppointments()
            } else {
                handleAdminError(data, null)
            }
            
        } catch (error) {
            handleAdminError(null, error)
        }
    }

    const getDashData = async () => {
        try {

            const {data} = await axios.get(backendUrl +'/api/admin/dashboard',{headers:{aToken}})

            if (data.success) {
                setDashData(data.dashData)
            } else {
                handleAdminError(data, null)
            }
            
        } catch (error) {
            handleAdminError(null, error)
        }
    }

    const value = {
        aToken,setAToken,
        backendUrl,doctors,
        getAllDoctors,changeAvailability,
        appointments,setAppointments,
        getAllAppointments,
        cancelAppointment,
        dashData,getDashData
    }

    return (
        <AdminContext.Provider value={value}>
            {props.children}
        </AdminContext.Provider>
    )
    
}

export default AdminContextProvider ;