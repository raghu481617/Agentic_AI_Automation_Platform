import '../styles/globals.css'
import React from 'react'
import { ProtectedRoute, GuestRoute } from '../components/RouteGuard'

export default function MyApp({ Component, pageProps }) {
  const content = <Component {...pageProps} />

  if (Component.protected) {
    return <ProtectedRoute>{content}</ProtectedRoute>
  }

  if (Component.guestOnly) {
    return <GuestRoute>{content}</GuestRoute>
  }

  return content
}
