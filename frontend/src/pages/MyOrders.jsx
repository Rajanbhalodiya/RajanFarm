import React, { useContext } from 'react'
import {AppContext} from '../context/AppContext'
import { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useEffect } from 'react'
import {useNavigate} from 'react-router-dom'
import { assets } from '../assets/assets'

const MyOrders = () => {

  const { backendUrl, token, getDoctorsData } = useContext(AppContext)

  const [Appointments,setAppointments] = useState([])
  const [selectedInvoice, setSelectedInvoice] = useState(null)
  const months = ["","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]

  
  const slotDateFormat = (slotDate) => {
    const dateArray = slotDate.split('_')
    return dateArray[0]+" "+months[Number(dateArray[1])]+" " +dateArray[2]
  }
  
  const navigate = useNavigate()
  
  const getUserAppointments = async () => {
    try {

      const {data} = await axios.get(backendUrl + '/api/user/orders',{headers:{token}})

      if (data.success) {
        setAppointments((data.orders || data.appointments).reverse())
        console.log(data.orders || data.appointments)
      }
      
    } catch (error) {
      console.log(error);
      toast.error(error.message)
    }
  }

  const cancelAppointment = async(appointmentId) => {
    try {

      const {data} = await axios.post(backendUrl + '/api/user/cancel-order', {appointmentId},{headers:{token}})
      if (data.success) {
        toast.success(data.message)
        getUserAppointments()
        getDoctorsData()
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      console.log(error);
      toast.error(error.message)
    }
  }

  const initPay = (order) => {

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: 'Rajan Farm Payment',
      description: 'Mango Box Order Payment',
      order_id: order.id,
      receipt: order.receipt,
      handler: async (Response) => {
        console.log(Response)
        
        try {

          const {data} = await axios.post(backendUrl+'/api/user/verifyRazorpay',Response,{headers:{token}})
          if (data.success) {
            getUserAppointments()
            navigate('/my-orders')
          }          
        } catch (error) {
          console.log(error)
          toast.error(error.message)
        }

      }
    }

    const rzp = new window.Razorpay(options)
    rzp.open()

  }

  const appointmentRazorpay = async (appointmentId) => {

    try {

      const {data} = await axios.post(backendUrl+'/api/user/payment-razorpay',{appointmentId},{headers:{token}})

      if (data.success) {
        initPay(data.order)
      }
      
    } catch (error) {
      console.log(error)
    }

  }

  const downloadPDF = () => {
    const element = document.getElementById('invoice-capture');
    if (!element) return;

    if (window.html2pdf) {
      triggerHtml2Pdf(element);
    } else {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
      script.onload = () => {
        triggerHtml2Pdf(element);
      };
      document.body.appendChild(script);
    }
  };

  const triggerHtml2Pdf = (element) => {
    const opt = {
      margin:       0.4,
      filename:     `RajanFarm_Invoice_${selectedInvoice._id.slice(-6).toUpperCase()}.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    window.html2pdf().from(element).set(opt).save();
  };

  useEffect(()=>{
    if (token) {
      getUserAppointments()
    }
  },[token])

  return (
    <div className='py-8 animate-fade-in max-w-4xl mx-auto'>
      <div className='no-print'>
        <h2 className='text-3xl font-bold tracking-tight text-stone-800 border-b pb-4 mb-8'>My Mango Pre-Orders</h2>
        
        {Appointments.length === 0 ? (
          <div className='text-center py-20 bg-stone-50 rounded-3xl border border-dashed border-stone-200/80'>
            <p className='text-stone-400 text-base font-semibold'>You haven't placed any mango pre-orders yet.</p>
            <button onClick={() => navigate('/mangoes')} className='mt-4 bg-primary text-white text-sm px-6 py-2.5 rounded-full font-bold shadow-md hover:opacity-95 transition-all'>Shop Harvest Now</button>
          </div>
        ) : (
          <div className='flex flex-col gap-6'>
            {Appointments.map((item,index)=>{
              const mango = item.mangoData || item.docData || {}
              return (
                <div className='bg-white border border-stone-200/80 p-5 rounded-2xl flex flex-col md:flex-row gap-6 shadow-sm hover:shadow-md transition-shadow' key={index}>
                  
                  {/* Image */}
                  <div className='w-full md:w-36 h-28 flex-shrink-0 bg-stone-50 rounded-xl overflow-hidden border border-stone-100'>
                    <img className='w-full h-full object-cover' src={mango.image} alt="mango box" />
                  </div>

                  {/* Order Details */}
                  <div className='flex-1 flex flex-col gap-1.5 text-sm text-stone-500'>
                    <div className='flex items-center gap-2 flex-wrap'>
                      <span className='text-xs font-bold text-forest bg-forest/10 px-2 py-0.5 rounded-full border border-forest/10'>{mango.speciality || mango.category}</span>
                      <span className='text-xs font-bold text-stone-700 bg-stone-100 px-2 py-0.5 rounded-full border border-stone-200/60'>Box Weight: {mango.weight || mango.experience || '5 Kg'}</span>
                    </div>
                    <p className='text-stone-900 font-bold text-lg leading-snug'>{mango.name}</p>
                    <p className='text-stone-400 text-xs'>Origin: <span className='text-stone-600 font-medium'>{mango.address?.line1 || 'Talala Gir'}, {mango.address?.line2 || 'Gujarat'}</span></p>
                    <p className='text-stone-700 text-sm font-semibold mt-1'>
                      Dispatch Date: <span className='text-primary font-bold'>{slotDateFormat(item.slotDate)}</span> | Slot: <span className='text-stone-800 font-medium'>{item.slotTime}</span>
                    </p>
                    <div className='flex items-center gap-2 mt-1 text-xs text-stone-400'>
                      <p>Order Placed: {new Date(item.date).toLocaleDateString()}</p>
                      <p>|</p>
                      <p>Amount: <strong className='text-stone-900 text-sm'>₹{item.amount}</strong></p>
                    </div>
                  </div>

                  {/* Actions column */}
                  <div className='flex flex-col gap-2 justify-center min-w-48 no-print'>
                    {/* Status Display */}
                    {item.cancelled ? (
                      <span className='text-center py-2 bg-red-50 text-red-500 font-semibold border border-red-100 rounded-xl text-xs'>Order Cancelled</span>
                    ) : item.isCompleted ? (
                      <div className='flex flex-col gap-1.5'>
                        <span className='text-center py-2 bg-green-50 text-green-600 font-semibold border border-green-100 rounded-xl text-xs'>Delivered & Completed</span>
                        <button 
                          onClick={() => setSelectedInvoice(item)}
                          className='text-xs bg-stone-100 hover:bg-stone-200 text-stone-700 text-center py-2.5 rounded-xl border border-stone-200 font-bold transition-all cursor-pointer'
                        >
                          📄 View & Print Bill
                        </button>
                      </div>
                    ) : item.payment ? (
                      <div className='flex flex-col gap-1.5'>
                        <span className='text-center py-2 bg-green-50 text-green-600 font-semibold border border-green-100 rounded-xl text-xs'>Paid & Confirmed</span>
                        <button 
                          onClick={() => setSelectedInvoice(item)}
                          className='text-xs bg-stone-100 hover:bg-stone-200 text-stone-700 text-center py-2.5 rounded-xl border border-stone-200 font-bold transition-all cursor-pointer'
                        >
                          📄 View & Print Bill
                        </button>
                      </div>
                    ) : item.paymentMethod === 'COD' ? (
                      <div className='flex flex-col gap-1.5'>
                        <span className='text-center py-2 bg-amber-50 text-amber-600 font-semibold border border-amber-100 rounded-xl text-xs'>COD Confirmed</span>
                        <button 
                          onClick={() => setSelectedInvoice(item)}
                          className='text-xs bg-stone-100 hover:bg-stone-200 text-stone-700 text-center py-2.5 rounded-xl border border-stone-200 font-bold transition-all cursor-pointer'
                        >
                          📄 View & Print Bill
                        </button>
                      </div>
                    ) : (
                      <button 
                        onClick={()=>appointmentRazorpay(item._id)} 
                        className='text-sm bg-primary hover:bg-primary/95 text-white text-center py-2.5 px-4 rounded-xl font-bold shadow-sm transition-all hover:scale-[1.01] transform cursor-pointer'
                      >
                        Pay ₹{item.amount} with Razorpay
                      </button>
                    )}

                    {/* Cancellation Action */}
                    {!item.cancelled && !item.isCompleted && (
                      <button 
                        onClick={()=> cancelAppointment(item._id)} 
                        className='text-xs text-stone-400 hover:text-red-500 hover:bg-red-50 text-center py-2 rounded-xl transition-all border border-transparent hover:border-red-100 cursor-pointer'
                      >
                        Cancel Order
                      </button>
                    )}
                  </div>

                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Invoice Modal Overlay */}
      {selectedInvoice && (
        <div className='fixed inset-0 bg-stone-900/50 backdrop-blur-sm z-[999] flex items-center justify-center p-4 no-print' onClick={() => setSelectedInvoice(null)}>
          <div className='bg-white w-full max-w-2xl rounded-3xl p-6 sm:p-8 shadow-2xl relative border border-stone-100 print-area max-h-[90vh] overflow-y-auto' onClick={(e) => e.stopPropagation()}>
            
            {/* Close Button */}
            <button onClick={() => setSelectedInvoice(null)} className='absolute top-6 right-6 p-2 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-full transition-colors no-print cursor-pointer'>
              <img className='w-5 h-5' src={assets.cross_icon} alt="close" />
            </button>

            {/* Print style overrides */}
            <style>{`
              @media print {
                .no-print {
                  display: none !important;
                }
                .fixed.inset-0 {
                  position: static !important;
                  background: none !important;
                  backdrop-filter: none !important;
                  padding: 0 !important;
                  margin: 0 !important;
                  display: block !important;
                }
                .print-area {
                  position: static !important;
                  width: 100% !important;
                  max-width: 100% !important;
                  box-shadow: none !important;
                  border: none !important;
                  padding: 0 !important;
                  margin: 0 !important;
                  max-height: none !important;
                  overflow: visible !important;
                }
                .no-print-pr {
                  padding-right: 0 !important;
                }
              }
            `}</style>

            {/* Receipt Content */}
            <div className='flex flex-col gap-6 text-stone-800 p-6 bg-white rounded-2xl' id='invoice-capture'>
              
              {/* Receipt Top Section */}
              <div className='flex justify-between items-start border-b border-stone-100 pb-5'>
                <div>
                  <h2 className='text-2xl font-extrabold text-primary tracking-wide font-sans'>Rajan Farm</h2>
                  <p className='text-xs text-stone-400 mt-1 font-medium'>Direct-From-Farmer Premium Kesar Mangoes</p>
                  <p className='text-xs text-stone-400 font-medium'>Talala Gir, Gujarat, India - 362150</p>
                </div>
                <div className='text-right pr-8 no-print-pr'>
                  <span className='text-xs uppercase tracking-widest font-bold text-forest bg-forest/10 border border-forest/10 px-3 py-1 rounded-full'>
                    {selectedInvoice.payment ? 'Paid Receipt' : 'COD Booking'}
                  </span>
                  <p className='text-xs text-stone-500 font-semibold mt-3'>INV-#{selectedInvoice._id.slice(-6).toUpperCase()}</p>
                  <p className='text-xs text-stone-400'>Date: {new Date(selectedInvoice.date).toLocaleDateString()}</p>
                </div>
              </div>

              {/* Booking & Delivery details */}
              <div className='grid grid-cols-2 gap-4 text-xs bg-stone-50 p-4 rounded-xl border border-stone-200/50'>
                <div>
                  <h4 className='font-bold text-stone-500 uppercase tracking-wider mb-1'>Billed To:</h4>
                  <p className='font-bold text-stone-800 text-sm'>{selectedInvoice.userData.name}</p>
                  <p className='text-stone-500'>{selectedInvoice.userData.email}</p>
                  <p className='text-stone-500 mt-1'>
                    {selectedInvoice.userData.address?.line1 || 'Talala Gir'}<br />
                    {selectedInvoice.userData.address?.line2 || 'Gujarat, India'}
                  </p>
                </div>
                <div>
                  <h4 className='font-bold text-stone-500 uppercase tracking-wider mb-1'>Delivery & Payment:</h4>
                  <p className='text-stone-600'><span className='font-semibold text-stone-700'>Dispatch Date:</span> {slotDateFormat(selectedInvoice.slotDate)}</p>
                  <p className='text-stone-600'><span className='font-semibold text-stone-700'>Delivery Batch:</span> {selectedInvoice.slotTime}</p>
                  <p className='text-stone-600 mt-1'><span className='font-semibold text-stone-700'>Payment Option:</span> {selectedInvoice.paymentMethod === 'COD' ? 'Cash on Delivery (COD)' : 'Online Payment'}</p>
                  <p className='text-stone-600'><span className='font-semibold text-stone-700'>Payment Status:</span> <strong className={selectedInvoice.payment ? 'text-green-600' : 'text-amber-600'}>{selectedInvoice.payment ? 'PAID' : 'Pending Payment'}</strong></p>
                </div>
              </div>

              {/* Items Table */}
              <div>
                <table className='w-full text-left text-xs border-collapse'>
                  <thead>
                    <tr className='border-b border-stone-200 text-stone-500 font-bold uppercase tracking-wider'>
                      <th className='py-2 pb-3'>Mango Variety / Item</th>
                      <th className='py-2 pb-3 text-center'>Size</th>
                      <th className='py-2 pb-3 text-right'>Pre-Book Price</th>
                      <th className='py-2 pb-3 text-center'>Qty</th>
                      <th className='py-2 pb-3 text-right'>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className='border-b border-stone-100 text-stone-700 font-medium'>
                      <td className='py-4 font-bold text-stone-900'>{selectedInvoice.mangoData?.name}</td>
                      <td className='py-4 text-center'>{selectedInvoice.mangoData?.weight || '5 Kg'}</td>
                      <td className='py-4 text-right'>₹{selectedInvoice.amount}</td>
                      <td className='py-4 text-center'>1</td>
                      <td className='py-4 text-right font-bold'>₹{selectedInvoice.amount}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Summary calculations */}
              <div className='flex justify-end mt-2'>
                <div className='w-full max-w-[240px] flex flex-col gap-2 text-xs border-t border-stone-100 pt-4'>
                  <div className='flex justify-between text-stone-500 font-medium'>
                    <span>Subtotal:</span>
                    <span>₹{selectedInvoice.amount}</span>
                  </div>
                  <div className='flex justify-between text-stone-500 font-medium'>
                    <span>Shipping & Packing:</span>
                    <span className='text-forest font-semibold'>FREE</span>
                  </div>
                  <div className='flex justify-between text-sm text-stone-900 font-extrabold border-t border-stone-100 pt-2'>
                    <span>Grand Total:</span>
                    <span className='text-primary'>₹{selectedInvoice.amount}</span>
                  </div>
                </div>
              </div>

              {/* Receipt Bottom Details */}
              <div className='border-t border-stone-100 pt-5 text-center text-xs text-stone-400 font-medium mt-4 flex flex-col gap-1'>
                <p>This is a computer-generated tax invoice for your orchard pre-booking.</p>
                <p className='text-stone-500 font-bold'>Thank you for supporting organic direct-from-farmer harvesting!</p>
              </div>

            </div>

            {/* Print Action Buttons */}
            <div className='mt-8 flex flex-col sm:flex-row gap-3 no-print'>
              <button 
                onClick={downloadPDF}
                className='flex-1 bg-primary hover:bg-primary/95 text-white font-bold text-sm py-3.5 rounded-xl shadow-md transition-all hover:scale-[1.01] transform cursor-pointer flex items-center justify-center gap-2'
              >
                📥 Download PDF Bill
              </button>
              <button 
                onClick={() => window.print()}
                className='flex-1 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-sm py-3.5 rounded-xl border border-stone-200 transition-all cursor-pointer flex items-center justify-center gap-2'
              >
                🖨️ Print Invoice
              </button>
              <button 
                onClick={() => setSelectedInvoice(null)}
                className='flex-1 border border-stone-200 hover:bg-stone-50 text-stone-600 font-bold text-sm py-3.5 rounded-xl transition-all cursor-pointer'
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  )
}

export default MyOrders
