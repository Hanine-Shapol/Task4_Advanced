import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import SignUp from './pages/SignUp'
import DashBoard from './pages/DashBoard'
import ReadItems from './pages/ReadItems'
import AddItems from './pages/AddItems'
import ShowItems from './pages/ShowItems'
import EditItem from './pages/EditItem'


const router = createBrowserRouter([
  {
    path: "/",
    element: <Register />,
    children: [
      {
        index: true,
        element: <Navigate to="/signup" replace />
      },
      {
        path: "signup",
        element: <SignUp/>
      },
      {
        path: "login",
        element: <Login />
      }
    ]
  },
{
  path: "/dashboard",
  element: <DashBoard />,
  children: [
    {
      path:"",
      element:<ReadItems/>
    },
    {
      path:"additems",
      element:<AddItems/>
    },
        {
      path:"showitem/:id",
      element:<ShowItems/>
    },
    {
      path:"edititem/:id",
      element: <EditItem/>
    }
  ]
}
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)