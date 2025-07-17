// Frontend\src\context\ThemeContext.tsx

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"

type Theme = "light" | "dark"
type UserRole = "client" | "agent" | "admin"

interface User {
  id: string
  firstname: string
  lastname: string
  email: string
  isEmailVerified: boolean
  role: UserRole
}

interface ThemeContextType {
  theme: Theme
  toggleTheme: () => void
  canToggleTheme: boolean
  userRole: UserRole | null
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [userRole, setUserRole] = useState<UserRole | null>(null)
  const [canToggleTheme, setCanToggleTheme] = useState(false)

  // Get user data from localStorage
  const getUserFromStorage = (): User | null => {
    try {
      const userData = localStorage.getItem("user") // Adjust key name as needed
      return userData ? JSON.parse(userData) : null
    } catch (error) {
      console.error("Error parsing user data from localStorage:", error)
      return null
    }
  }

  const [theme, setTheme] = useState<Theme>(() => {
    const user = getUserFromStorage()
    const userRole = user?.role || null
    
    // Force light mode for client and agent roles
    if (userRole === "client" || userRole === "agent") {
      return "light"
    }
    
    // For admin users, check saved preference or system preference
    if (userRole === "admin") {
      const savedTheme = localStorage.getItem("theme") as Theme | null
      const systemPreference = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
      return savedTheme || systemPreference
    }
    
    // Default to light if no user data
    return "light"
  })

  // Set up user role and theme permissions
  useEffect(() => {
    const user = getUserFromStorage()
    const role = user?.role || null
    
    setUserRole(role)
    setCanToggleTheme(role === "admin")
    
    // Force light theme for client and agent
    if (role === "client" || role === "agent") {
      setTheme("light")
    }
  }, [])

  // Listen for changes in localStorage (in case user data changes)
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "user") {
        const user = getUserFromStorage()
        const role = user?.role || null
        
        setUserRole(role)
        setCanToggleTheme(role === "admin")
        
        // Force light theme for client and agent
        if (role === "client" || role === "agent") {
          setTheme("light")
        }
      }
    }

    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  useEffect(() => {
    // Update class on document element when theme changes
    const root = window.document.documentElement
    root.classList.remove("light", "dark")
    root.classList.add(theme)
    
    // Only save theme preference for admin users
    if (userRole === "admin") {
      localStorage.setItem("theme", theme)
    }
  }, [theme, userRole])

  const toggleTheme = () => {
    // Only allow theme toggle for admin users
    if (userRole === "admin") {
      setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"))
    } else {
      console.warn("Theme toggle is only available for admin users")
    }
  }

  return (
    <ThemeContext.Provider 
      value={{ 
        theme, 
        toggleTheme, 
        canToggleTheme, 
        userRole 
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}