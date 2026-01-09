import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Login from './pages/login.jsx'
import Verify from './pages/Verify.jsx'
import Unautho from './pages/Unautho.jsx'
import Register from './pages/Register.jsx'
import Profile from './component/Profile.jsx'
import Input from './pages/Input.jsx'
import Detail from './pages/Detail.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'





const router = createBrowserRouter([
  {
    path: "/",
    element: <Register />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/Detail",
    element: <Detail />,
  },
  {
    path: "/Input",
    element: <Input />,
  },
  {
    path: "/Unautho",
    element: <Unautho />,
  },
  {
    path: "/Verify",
    element: <Verify />,
  },
  {
    path: "/App",
    element: <App />,
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
    
  </StrictMode>,
)

