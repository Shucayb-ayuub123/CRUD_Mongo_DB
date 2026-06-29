import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/getUsers");
        setUsers(response.data);
      } catch (error) {
        console.log("Error:", error);
      }
    };
    fetchData();
  }, []);

  const DeleteUser = async (userId) => {
   
      const response = await axios.delete(
        `http://localhost:8000/api/DeleteUser/${userId}`
      ).then(response => toast.success(response.data.message, {
        position: "top-right",
        duration: 2000,
      })).catch(error => toast.error(response.error?.data?.message, {
        position: "top-right",
        duration: 2000,
      })) 

      

      setUsers((prevUsers) =>
        prevUsers.filter((user) => user._id !== userId)
      );
    
    }

  return (
    <div className='min-h-screen bg-gray-100 flex items-start justify-center p-8'>
      <div className='w-full max-w-5xl'>
        <div className='flex items-center justify-between mb-7'>
          <div>
            <h1 className='text-2xl font-bold text-gray-800'>Users</h1>
            <p className='text-sm text-gray-400 mt-0.5'>Manage your team members</p>
          </div>
          <Link to="/Form" className='inline-flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-800 shadow-lg shadow-gray-900/10 transition-all duration-200'>
            <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2.5} d='M12 4v16m8-8H4' />
            </svg>
            Add User
          </Link>
        </div>

        <div className='bg-gray-50 rounded-2xl shadow-sm border border-gray-200 overflow-hidden'>
          <div className='overflow-x-auto'>
            <table className='w-full'>
              <thead>
                <tr className='bg-gray-100'>
                  <th className='text-left px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider'>No</th>
                  <th className='text-left px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider'>Name</th>
                  <th className='text-left px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider'>Email</th>
                  <th className='text-left px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider'>Address</th>
                  <th className='text-right px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider'>Actions</th>
                </tr>
              </thead>
              <tbody className='divide-y divide-gray-200'>
                {users.length === 0 ? (
                  <tr>
                    <td colSpan={5} className='px-6 py-16 text-center'>
                      <div className='flex flex-col items-center justify-center gap-3'>
                        <svg className='w-12 h-12 text-gray-300' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4' />
                        </svg>
                        <p className='text-sm font-medium text-gray-400'>No data available</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  users.map((user, index) => (
                  <tr key={user._id} className='group hover:bg-gray-100 transition-all duration-200'>
                    <td className='px-6 py-4'>
                      <span className='inline-flex items-center justify-center w-7 h-7 rounded-lg bg-gray-200 text-xs font-medium text-gray-600 group-hover:bg-gray-300 transition-colors duration-200'>{index + 1}</span>
                    </td>
                    <td className='px-6 py-4'>
                      <div className='flex items-center gap-3'>

                        <span className='text-sm font-medium text-gray-900'>{user.name}</span>
                      </div>
                    </td>
                    <td className='px-6 py-4 text-sm text-gray-700'>{user.email}</td>
                    <td className='px-6 py-4'>
                      <span className='inline-flex items-center gap-1.5 text-sm text-gray-700'>
                        <svg className='w-3.5 h-3.5 text-gray-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z' />
                          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 11a3 3 0 11-6 0 3 3 0 016 0z' />
                        </svg>
                        {user.address}
                      </span>
                    </td>
                    <td className='px-6 py-4 text-right'>
                      <div className='flex items-center justify-end gap-1.5'>
                        <Link to={"/Update/" + user._id} className='inline-flex items-center justify-center w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 hover:shadow-sm transition-all duration-150' title='Edit'>
                          <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z' />
                          </svg>
                        </Link>
                        <button onClick={() => DeleteUser(user._id)} className='inline-flex items-center justify-center w-10 h-10 rounded-lg bg-rose-50 text-rose-500 hover:bg-rose-100 hover:shadow-sm transition-all duration-150' title='Delete'>
                          <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16' />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
                )}
              </tbody>
            </table>
          </div>
          <div className='px-6 py-3.5 border-t border-gray-50 flex items-center justify-between bg-gray-50/50'>
            <span className='text-xs font-medium text-gray-400'>{users.length} total users</span>
            <span className='text-xs font-medium text-gray-300'>Page 1 of 1</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Users
