import React from 'react'
import Users from './components/Users'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import Form from './components/Form'
import Update from "./components/Update"
const App = () => {
  const route = createBrowserRouter([
    {
      path: "/",
      element : <Users />
    },
    {
       path:"/Form",
       element : <Form />
    },
    {
      path:"/Update/:id",
      element:<Update />
    }
  ])
  return (
    <div>
         <RouterProvider router={route}></RouterProvider>
    </div>
  )
}

export default App