import { useState } from 'react'
import {createBrowserRouter,RouterProvider} from 'react-router-dom'
import Homepage from './components/Homepage'
import Register from './components/register'
import Layout from './components/layout'
import Login from './components/login'
import DoctorLoginPage from './components/doctor_login'

function App() {
  const routes=createBrowserRouter([{
    path:"/",
    element:<Layout/>,
    children:[
      {path:"/login",element:<Login/>},
      {path:"/register",element:<Register/>},
      {path:"/",element:<Homepage/>},
      {path:"/doctor_login",element:<DoctorLoginPage/>}
    ]
  }]);
  return (
    <> <RouterProvider router={routes}/> </>
  )
}

export default App
