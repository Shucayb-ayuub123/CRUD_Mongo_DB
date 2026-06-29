import axios from "axios"
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import toast from "react-hot-toast"
const Update = () => {
  const navigate = useNavigate()

  const users = {
    name: "",
    email: "",
    address: ""
  }

  const { id } = useParams()

  const [user, setUsers] = useState(users)
  const [errors, setErrors] = useState({})

  const InputHandler = (e) => {
    const { name, value } = e.target
    setUsers({ ...user, [name]: value })
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" })
    }
  }

  useEffect(() => {
    axios.get(`http://localhost:8000/api/getUser/${id}`)
      .then((response) => setUsers(response.data))
      .catch((error) => {
        console.log(error)
      })
  }, [id])

  const validate = () => {
    const newErrors = {}
    if (!user.name.trim()) newErrors.name = "Name is required"
    if (!user.email.trim()) newErrors.email = "Email is required"
    if (!user.address.trim()) newErrors.address = "Address is required"
    return newErrors
  }

  const submitForm = async (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    setErrors({})
    await axios.patch(`http://localhost:8000/api/updateUser/${id}`, user)
      .then((response) => toast.success(response.data.message, { position: "top-right", duration: 2000 }))
      .catch((error) => toast.error(error.response?.data?.message, { position: "top-right", duration:2000}))

  }


  return (
    <div
      className='fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4'
    >
      <div className='w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden'>
        <div className='px-8 pt-8 pb-2'>
          <button
            type='button'
            onClick={() => navigate('/')}
            className='flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900 transition-colors duration-150 mb-4'
          >
            <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 19l-7-7 7-7' />
            </svg>
            Back
          </button>
          <h3 className='text-lg font-semibold text-slate-900'>Edit User</h3>
          <p className='text-sm text-slate-500 mt-1'>Fill in the details below</p>
        </div>
        <form className='px-8 pt-4 pb-8 space-y-4' onSubmit={submitForm}>
          <div className='space-y-1.5'>
            <label className='text-xs font-semibold text-slate-600 uppercase tracking-wider'>
              Name <span className='text-rose-400'>*</span>
            </label>
            <input
              type='text'
              onChange={InputHandler}
              name='name'
              value={user.name}
              placeholder='John Doe'
              className={`w-full px-4 py-2.5 rounded-lg border bg-white text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all duration-150 ${errors.name ? 'border-rose-400 focus:ring-rose-400/20 focus:border-rose-400' : 'border-slate-200 focus:ring-slate-900/10 focus:border-slate-900'}`}
            />
            {errors.name && <p className='text-xs text-rose-500 mt-1'>{errors.name}</p>}
          </div>
          <div className='space-y-1.5'>
            <label className='text-xs font-semibold text-slate-600 uppercase tracking-wider'>
              Email <span className='text-rose-400'>*</span>
            </label>
            <input
              type='email'
              onChange={InputHandler}
              name='email'
              value={user.email}
              placeholder='john@example.com'
              className={`w-full px-4 py-2.5 rounded-lg border bg-white text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all duration-150 ${errors.email ? 'border-rose-400 focus:ring-rose-400/20 focus:border-rose-400' : 'border-slate-200 focus:ring-slate-900/10 focus:border-slate-900'}`}
            />
            {errors.email && <p className='text-xs text-rose-500 mt-1'>{errors.email}</p>}
          </div>
          <div className='space-y-1.5'>
            <label className='text-xs font-semibold text-slate-600 uppercase tracking-wider'>
              Address <span className='text-rose-400'>*</span>
            </label>
            <input
              type='text'
              onChange={InputHandler}
              name='address'
              value={user.address}
              placeholder='123 Main St, City'
              className={`w-full px-4 py-2.5 rounded-lg border bg-white text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all duration-150 ${errors.address ? 'border-rose-400 focus:ring-rose-400/20 focus:border-rose-400' : 'border-slate-200 focus:ring-slate-900/10 focus:border-slate-900'}`}
            />
            {errors.address && <p className='text-xs text-rose-500 mt-1'>{errors.address}</p>}
          </div>
          <div className='flex items-center gap-2 pt-2'>
            <button
              type='button'

              className='flex-1 px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all duration-150'
            >
              Cancel
            </button>
            <button
              type='submit'
              className='flex-1 px-4 py-2.5 rounded-lg bg-slate-900 text-sm font-medium text-white hover:bg-slate-800 transition-all duration-150'
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Update
