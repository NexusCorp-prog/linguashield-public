import { createBrowserRouter, Navigate } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'
import Login from './components/Login'
import LandingPage from './components/LandingPage'
import AdminPanel from './components/AdminPanel'
import StripeSuccess from './components/StripeSuccess'
import Dashboard from './components/Dashboard'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <Layout />,
        children: [
          { path: '/app', element: <Dashboard /> },
          { path: '/admin', element: <AdminPanel /> },
          { path: '/stripe/success', element: <StripeSuccess /> },
        ],
      },
    ],
  },
])