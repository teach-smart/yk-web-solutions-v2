import React, { lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
const Admin = lazy(() => import('./admin/AdminApp.jsx'))
const isAdmin = window.location.pathname.replace(/\/+$/, '') === '/admin'
createRoot(document.getElementById('root')).render(
  isAdmin ? <Suspense fallback={<div className="min-h-screen bg-ink" />}><Admin /></Suspense> : <App />
)
