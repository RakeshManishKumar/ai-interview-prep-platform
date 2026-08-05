// state layer

import { createContext, useState, useEffect } from "react"
import { getMe } from "./services/auth.api"

export const AuthContext = createContext()

// store 2 things
// 1. user data
// 2. loading or not 

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true) // Start with true for initial check

  useEffect(() => {
    const checkUser = async () => {
      try {
        console.log("Checking user authentication...")
        const userData = await getMe()
        console.log("User data:", userData)
        setUser(userData.user)
      } catch (error) {
        console.log("User not authenticated:", error.response?.status)
        // User not logged in, which is fine
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    checkUser()
  }, [])

  return (
    <AuthContext.Provider value={{ user, setUser, loading, setLoading }}>
      {children}
    </AuthContext.Provider>
  )
}
