// Frontend\src\pages\client\layout\Sidebar.tsx

"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { Link, useLocation } from "react-router-dom"
import {
  BarChart2,
  DollarSign,
  User,
  Monitor,
  Users,
  Briefcase,
  // HeadphonesIcon,
  Home,
  UserPlus,
  BarChart3,
  Percent,
  CreditCard,
  PlusCircle,
  ArrowUpDown,
  ArrowDownToLine,
  List,
  Trophy,
  History,
  Wallet,
  // CopyPlus,
  // Copy,

} from "lucide-react"

interface SidebarProps {
  open: boolean
  setOpen: (open: boolean) => void
  isMobile?: boolean
  onItemClick?: () => void
}

interface MenuItem {
  title: string
  icon: React.ElementType
  path?: string
  submenu?: {
    title: string
    path: string

    icon: React.ElementType  // Add this line

  }[]
}

export default function Sidebar({ open, isMobile = false, onItemClick }: SidebarProps) {
  const location = useLocation()

  // const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({})

  const [isHoveringCollapsed, setIsHoveringCollapsed] = useState(false)
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const menuItems: MenuItem[] = [
    {
      title: "Dashboard",
      icon: Home,
      path: "/client/dashboard",
    },
    {
      title: "Financial Operations",
      icon: DollarSign,
      submenu: [

        { title: "Deposit", path: "/client/financial/deposit", icon: Wallet },
        { title: "Withdrawal", path: "/client/financial/withdrawal", icon: ArrowDownToLine },
        { title: "Transfer", path: "/client/financial/transfer", icon: ArrowUpDown },
        { title: "Transaction History", path: "/client/financial/history", icon: History },

      ],
    },
    {
      title: "My Account",
      icon: User,
      submenu: [

        { title: "Open New Account", path: "/client/account/new", icon: PlusCircle },
        { title: "Account List", path: "/client/account/list", icon: List },
        { title: "Trading Contest", path: "/client/account/trading-contest", icon: Trophy },

      ],
    },
    {
      title: "Trading Platforms",
      icon: Monitor,
      path: "/client/trading-platforms",
    },
    {
      title: "Refer A Friend",
      icon: Users,
      path: "/client/refer-friend",
    },
    {
      title: "Partner Zone",
      icon: Briefcase,
      submenu: [

        { title: "IB Account", path: "/client/partner/new-account", icon: UserPlus },
        { title: "Partner Dashboard", path: "/client/partner/dashboard", icon: BarChart3 },
        { title: "IB Commission", path: "/client/partner/ib-commission", icon: Percent },
        { title: "IB Withdrawal", path: "/client/partner/ib-withdrawal", icon: CreditCard },
      ],
    },
    // {
    //   title: "Copy Trading",
    //   icon: Copy,
    //   submenu: [{
    //     title: "Copy Request", path: "/client/copy/copy-request",
    //     icon: CopyPlus,
    //   }],
    // },


    // {
    //   title: "Customer Support",
    //   icon: HeadphonesIcon,
    //   submenu: [{ title: "My Enquiries", path: "/client/support/clientportal" }],
    // },
  ]



  const isActive = (path: string) => {
    return location.pathname === path
  }


  const handleItemClick = () => {
    if (onItemClick) {
      onItemClick()
    }
  }

  // Handle hover for collapsed sidebar
  const handleSidebarMouseEnter = () => {
    if (!isMobile && !open) {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current)
      }
      hoverTimeoutRef.current = setTimeout(() => {
        setIsHoveringCollapsed(true)
      }, 50) // Reduced delay for faster response
    }
  }

  const handleSidebarMouseLeave = () => {
    if (!isMobile && !open) {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current)
      }
      hoverTimeoutRef.current = setTimeout(() => {
        setIsHoveringCollapsed(false)
      }, 150) // Optimized delay for smooth exit
    }
  }

  // Determine if sidebar should show expanded view
  const shouldShowExpanded = open || isMobile || (!isMobile && !open && isHoveringCollapsed)

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current)
      }
    }
  }, [])

  // useEffect(() => {
  //   const initializeExpandedMenus = () => {
  //     const newExpandedMenus: Record<string, boolean> = {}
  //     menuItems.forEach(item => {
  //       if (item.submenu) {
  //         const hasActiveItem = item.submenu.some(subItem => location.pathname === subItem.path)
  //         if (hasActiveItem) {
  //           newExpandedMenus[item.title] = true
  //         }
  //       }
  //     })
  //     setExpandedMenus(newExpandedMenus)
  //   }
  //   initializeExpandedMenus()
  // }, [])

  // useEffect(() => {
  //   const updateExpandedMenus = () => {
  //     setExpandedMenus(prev => {
  //       const newExpandedMenus = { ...prev }
  //       menuItems.forEach(item => {
  //         if (item.submenu) {
  //           const hasActiveItem = item.submenu.some(subItem => location.pathname === subItem.path)
  //           if (hasActiveItem && !newExpandedMenus[item.title]) {
  //             newExpandedMenus[item.title] = true
  //           }
  //         }
  //       })
  //       return newExpandedMenus
  //     })
  //   }
  //   updateExpandedMenus()
  // }, [location.pathname])


  return (
    <aside
      className={`
        ${isMobile
          ? `fixed left-0 top-0 z-50 h-full w-64 transform transition-transform duration-300 ease-in-out ${open ? 'translate-x-0' : '-translate-x-full'
          }`
          : `${shouldShowExpanded ? "w-64" : "w-20"} transition-all duration-500 ease-in-out`
        } 
        flex flex-col flex-shrink-0 overflow-hidden h-full bg-[#F5F5F5] dark:bg-[#111315]
      `}
      onMouseEnter={handleSidebarMouseEnter}
      onMouseLeave={handleSidebarMouseLeave}
    >
      {/* Option 1: Warm Sunset Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-pink-50 to-rose-100 dark:from-gray-900 dark:via-rose-900 dark:to-orange-900">
        {/* Warm-toned animated blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-8 left-8 w-28 h-28 bg-orange-300/60 rounded-full mix-blend-multiply filter blur-xl animate-blob dark:bg-orange-600/30"></div>
          <div className="absolute top-1/3 right-6 w-24 h-24 bg-rose-300/50 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000 dark:bg-rose-600/25"></div>
          <div className="absolute bottom-1/3 left-6 w-26 h-26 bg-pink-300/55 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000 dark:bg-pink-600/30"></div>
          <div className="absolute bottom-12 right-10 w-20 h-20 bg-amber-300/45 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-1000 dark:bg-amber-600/20"></div>
          <div className="absolute top-2/3 left-1/3 w-18 h-18 bg-red-300/40 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-3000 dark:bg-red-600/25"></div>
          <div className="absolute top-1/2 right-8 w-16 h-16 bg-yellow-300/35 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-5000 dark:bg-yellow-600/20"></div>
        </div>
      </div>

      {/* Option 2: Forest/Nature Gradient */}
      {/* <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-green-50 to-teal-100 dark:from-gray-900 dark:via-emerald-900 dark:to-green-900"> */}
      {/* Nature-toned animated blobs */}
      {/* <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-8 left-8 w-28 h-28 bg-emerald-300/60 rounded-full mix-blend-multiply filter blur-xl animate-blob dark:bg-emerald-600/30"></div>
          <div className="absolute top-1/3 right-6 w-24 h-24 bg-green-300/50 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000 dark:bg-green-600/25"></div>
          <div className="absolute bottom-1/3 left-6 w-26 h-26 bg-teal-300/55 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000 dark:bg-teal-600/30"></div>
          <div className="absolute bottom-12 right-10 w-20 h-20 bg-lime-300/45 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-1000 dark:bg-lime-600/20"></div>
          <div className="absolute top-2/3 left-1/3 w-18 h-18 bg-cyan-300/40 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-3000 dark:bg-cyan-600/25"></div>
          <div className="absolute top-1/2 right-8 w-16 h-16 bg-mint-300/35 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-5000 dark:bg-mint-600/20"></div>
        </div>
      </div> */}

      {/* Option 3: Purple/Violet Gradient */}
      {/* <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-100 dark:from-gray-900 dark:via-violet-900 dark:to-purple-900"> */}
      {/* Purple-toned animated blobs */}
      {/* <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-8 left-8 w-28 h-28 bg-violet-300/60 rounded-full mix-blend-multiply filter blur-xl animate-blob dark:bg-violet-600/30"></div>
          <div className="absolute top-1/3 right-6 w-24 h-24 bg-purple-300/50 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000 dark:bg-purple-600/25"></div>
          <div className="absolute bottom-1/3 left-6 w-26 h-26 bg-fuchsia-300/55 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000 dark:bg-fuchsia-600/30"></div>
          <div className="absolute bottom-12 right-10 w-20 h-20 bg-magenta-300/45 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-1000 dark:bg-magenta-600/20"></div>
          <div className="absolute top-2/3 left-1/3 w-18 h-18 bg-orchid-300/40 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-3000 dark:bg-orchid-600/25"></div>
          <div className="absolute top-1/2 right-8 w-16 h-16 bg-lavender-300/35 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-5000 dark:bg-lavender-600/20"></div>
        </div>
      </div> */}

      {/* Option 4: Ocean/Aqua Gradient */}
      {/* <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-cyan-50 to-blue-100 dark:from-gray-900 dark:via-sky-900 dark:to-cyan-900"> */}
      {/* Ocean-toned animated blobs */}
      {/* <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-8 left-8 w-28 h-28 bg-sky-300/60 rounded-full mix-blend-multiply filter blur-xl animate-blob dark:bg-sky-600/30"></div>
          <div className="absolute top-1/3 right-6 w-24 h-24 bg-cyan-300/50 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000 dark:bg-cyan-600/25"></div>
          <div className="absolute bottom-1/3 left-6 w-26 h-26 bg-blue-300/55 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000 dark:bg-blue-600/30"></div>
          <div className="absolute bottom-12 right-10 w-20 h-20 bg-azure-300/45 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-1000 dark:bg-azure-600/20"></div>
          <div className="absolute top-2/3 left-1/3 w-18 h-18 bg-teal-300/40 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-3000 dark:bg-teal-600/25"></div>
          <div className="absolute top-1/2 right-8 w-16 h-16 bg-turquoise-300/35 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-5000 dark:bg-turquoise-600/20"></div>
        </div>
      </div> */}

      {/* Option 5: Monochrome Gradient */}
      {/* <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-slate-50 to-zinc-100 dark:from-gray-900 dark:via-slate-800 dark:to-zinc-900"> */}
      {/* Monochrome animated blobs */}
      {/* <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-8 left-8 w-28 h-28 bg-gray-300/60 rounded-full mix-blend-multiply filter blur-xl animate-blob dark:bg-gray-600/30"></div>
          <div className="absolute top-1/3 right-6 w-24 h-24 bg-slate-300/50 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000 dark:bg-slate-600/25"></div>
          <div className="absolute bottom-1/3 left-6 w-26 h-26 bg-zinc-300/55 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000 dark:bg-zinc-600/30"></div>
          <div className="absolute bottom-12 right-10 w-20 h-20 bg-neutral-300/45 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-1000 dark:bg-neutral-600/20"></div>
          <div className="absolute top-2/3 left-1/3 w-18 h-18 bg-stone-300/40 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-3000 dark:bg-stone-600/25"></div>
          <div className="absolute top-1/2 right-8 w-16 h-16 bg-cool-gray-300/35 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-5000 dark:bg-cool-gray-600/20"></div>
        </div>
      </div> */}

      {/* Header */}
      <div className="flex h-16 items-center justify-center border-gray-200 dark:border-gray-700 transition-all duration-500 ease-in-out flex-shrink-0">
        <div className={`transition-all duration-500 ease-in-out ${shouldShowExpanded ? 'opacity-100 scale-100' : 'opacity-100 scale-100'}`}>
          {shouldShowExpanded ? (
            <div className="flex items-center space-x-2 gap-0.5 text-gray-800 dark:text-white font-bold text-2xl ">
              <img
                src="/logo-removebg.png"
                alt="KiteForex Logo"
                className="h-8 text-gray-800 dark:text-white whitespace-nowrap transition-all duration-500 ease-in-out"
              /> KiteForex
            </div>
          ) : (
            <BarChart2 className="h-8 w-8 text-gray-800 dark:text-white transition-all duration-500 ease-in-out" />
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="mt-2 px-2 mb-4 overflow-y-auto flex-1 scrollbar-hidden min-h-0">
        <ul className="">
          {menuItems.map((item) => (
            <div key={item.title}>
              {/* Menu Title - Unclickable and smaller font */}
              {/* <div className={`-my-2 px-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider transition-all duration-500 ease-in-out overflow-hidden ${shouldShowExpanded ? 'opacity-100 max-w-full' : 'opacity-0 max-w-0'}`}>
                {item.title}
              </div> */}

              {/* Menu Items */}
              {/* {item.submenu ? ( */}
              {/* Submenu Items */}
              {/* item.submenu.map((subItem) => (
                  <li key={subItem.title} className="relative py-0.5">
                    <Link
                      to={subItem.path}
                      onClick={handleItemClick}
                      className={`flex items-center rounded-sidebar px-3 py-2 text-sm font-medium transition-all duration-300 ease-in-out ${isActive(subItem.path)
                        ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg transform scale-100 font-semibold"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-400 hover:to-purple-500 hover:text-white hover:shadow-md hover:scale-102"
                        } ${shouldShowExpanded ? "" : "justify-center"}`}
                    >
                      <subItem.icon className={`h-5 w-5 transition-all duration-300 ease-in-out ${isActive(subItem.path)
                        ? "text-gray-900 dark:text-gray-100"
                        : "text-gray-500 dark:text-gray-400"
                        }`} />
                      <span className={`ml-3 whitespace-nowrap transition-all duration-500 ease-in-out overflow-hidden ${shouldShowExpanded ? 'opacity-100 max-w-full' : 'opacity-0 max-w-0 ml-0'
                        }`}>
                        {subItem.title}
                      </span>
                    </Link>
                  </li>
                ))
              ) : ( */}
              {/* Single Menu Item */}
              {/* <li className="relative">
                  <Link
                    to={item.path || "#"}
                    onClick={handleItemClick}
                    className={`flex items-center rounded-sidebar px-3 py-2 text-sm font-medium transition-all duration-300 ease-in-out ${isActive(item.path || "")

                      ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg transform scale-100 font-semibold"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-400 hover:to-purple-500 hover:text-white hover:shadow-md hover:scale-102"
                      } ${shouldShowExpanded ? "" : "justify-center"}`}
                  >
                    <item.icon className={`h-5 w-5 transition-all duration-300 ease-in-out ${isActive(item.path || "")
                      ? "text-gray-900 dark:text-gray-100"
                      : "text-gray-500 dark:text-gray-400"
                      }`} />
                    <span className={`ml-3 whitespace-nowrap transition-all duration-500 ease-in-out overflow-hidden ${shouldShowExpanded ? 'opacity-100 max-w-full' : 'opacity-0 max-w-0 ml-0'
                      }`}>
                      {item.title}
                    </span>
                  </Link>
                </li>
              )} */}

              {/* Option 1: Warm Sunset Theme */}
              {item.submenu ? (
                /* Submenu Items */
                item.submenu.map((subItem) => (
                  <li key={subItem.title} className="relative py-0.5">
                    <Link
                      to={subItem.path}
                      onClick={handleItemClick}
                      className={`flex items-center rounded-sidebar px-3 py-2 text-sm font-medium transition-all duration-300 ease-in-out ${isActive(subItem.path)
                        ? "bg-gradient-to-r from-orange-500 to-rose-600 text-white shadow-lg transform scale-100 font-semibold"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-orange-400 hover:to-rose-500 hover:text-white hover:shadow-md hover:scale-102"
                        } ${shouldShowExpanded ? "" : "justify-center"}`}
                    >
                      <subItem.icon className={`h-5 w-5 transition-all duration-300 ease-in-out ${isActive(subItem.path)
                        ? "text-gray-900 dark:text-gray-100"
                        : "text-gray-500 dark:text-gray-400"
                        }`} />
                      <span className={`ml-3 whitespace-nowrap transition-all duration-500 ease-in-out overflow-hidden ${shouldShowExpanded ? 'opacity-100 max-w-full' : 'opacity-0 max-w-0 ml-0'
                        }`}>
                        {subItem.title}
                      </span>
                    </Link>
                  </li>
                ))
              ) : (
                /* Single Menu Item */
                <li className="relative">
                  <Link
                    to={item.path || "#"}
                    onClick={handleItemClick}
                    className={`flex items-center rounded-sidebar px-3 py-2 text-sm font-medium transition-all duration-300 ease-in-out ${isActive(item.path || "")
                      ? "bg-gradient-to-r from-orange-500 to-rose-600 text-white shadow-lg transform scale-100 font-semibold"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-orange-400 hover:to-rose-500 hover:text-white hover:shadow-md hover:scale-102"
                      } ${shouldShowExpanded ? "" : "justify-center"}`}
                  >
                    <item.icon className={`h-5 w-5 transition-all duration-300 ease-in-out ${isActive(item.path || "")
                      ? "text-gray-900 dark:text-gray-100"
                      : "text-gray-500 dark:text-gray-400"
                      }`} />
                    <span className={`ml-3 whitespace-nowrap transition-all duration-500 ease-in-out overflow-hidden ${shouldShowExpanded ? 'opacity-100 max-w-full' : 'opacity-0 max-w-0 ml-0'
                      }`}>
                      {item.title}
                    </span>
                  </Link>
                </li>
              )}

              {/* Option 2: Ocean Theme */}
              {/* {item.submenu ? ( */}
              {/* Submenu Items */}
              {/* item.submenu.map((subItem) => (
                  <li key={subItem.title} className="relative py-0.5">
                    <Link
                      to={subItem.path}
                      onClick={handleItemClick}
                      className={`flex items-center rounded-sidebar px-3 py-2 text-sm font-medium transition-all duration-300 ease-in-out ${isActive(subItem.path)
                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg transform scale-100 font-semibold"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-cyan-400 hover:to-blue-500 hover:text-white hover:shadow-md hover:scale-102"
                        } ${shouldShowExpanded ? "" : "justify-center"}`}
                    >
                      <subItem.icon className={`h-5 w-5 transition-all duration-300 ease-in-out ${isActive(subItem.path)
                        ? "text-gray-900 dark:text-gray-100"
                        : "text-gray-500 dark:text-gray-400"
                        }`} />
                      <span className={`ml-3 whitespace-nowrap transition-all duration-500 ease-in-out overflow-hidden ${shouldShowExpanded ? 'opacity-100 max-w-full' : 'opacity-0 max-w-0 ml-0'
                        }`}>
                        {subItem.title}
                      </span>
                    </Link>
                  </li>
                ))
              ) : ( */}
              {/* Single Menu Item */}
              {/* <li className="relative">
                  <Link
                    to={item.path || "#"}
                    onClick={handleItemClick}
                    className={`flex items-center rounded-sidebar px-3 py-2 text-sm font-medium transition-all duration-300 ease-in-out ${isActive(item.path || "")
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg transform scale-100 font-semibold"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-cyan-400 hover:to-blue-500 hover:text-white hover:shadow-md hover:scale-102"
                      } ${shouldShowExpanded ? "" : "justify-center"}`}
                  >
                    <item.icon className={`h-5 w-5 transition-all duration-300 ease-in-out ${isActive(item.path || "")
                      ? "text-gray-900 dark:text-gray-100"
                      : "text-gray-500 dark:text-gray-400"
                      }`} />
                    <span className={`ml-3 whitespace-nowrap transition-all duration-500 ease-in-out overflow-hidden ${shouldShowExpanded ? 'opacity-100 max-w-full' : 'opacity-0 max-w-0 ml-0'
                      }`}>
                      {item.title}
                    </span>
                  </Link>
                </li>
              )} */}

              {/* Option 3: Forest Theme */}
              {/* {item.submenu ? ( */}
              {/* Submenu Items */}
              {/* item.submenu.map((subItem) => (
                  <li key={subItem.title} className="relative py-0.5">
                    <Link
                      to={subItem.path}
                      onClick={handleItemClick}
                      className={`flex items-center rounded-sidebar px-3 py-2 text-sm font-medium transition-all duration-300 ease-in-out ${isActive(subItem.path)
                        ? "bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg transform scale-100 font-semibold"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-emerald-400 hover:to-green-500 hover:text-white hover:shadow-md hover:scale-102"
                        } ${shouldShowExpanded ? "" : "justify-center"}`}
                    >
                      <subItem.icon className={`h-5 w-5 transition-all duration-300 ease-in-out ${isActive(subItem.path)
                        ? "text-gray-900 dark:text-gray-100"
                        : "text-gray-500 dark:text-gray-400"
                        }`} />
                      <span className={`ml-3 whitespace-nowrap transition-all duration-500 ease-in-out overflow-hidden ${shouldShowExpanded ? 'opacity-100 max-w-full' : 'opacity-0 max-w-0 ml-0'
                        }`}>
                        {subItem.title}
                      </span>
                    </Link>
                  </li>
                ))
              ) : ( */}
              {/* Single Menu Item */}
              {/* <li className="relative">
                  <Link
                    to={item.path || "#"}
                    onClick={handleItemClick}
                    className={`flex items-center rounded-sidebar px-3 py-2 text-sm font-medium transition-all duration-300 ease-in-out ${isActive(item.path || "")
                      ? "bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg transform scale-100 font-semibold"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-emerald-400 hover:to-green-500 hover:text-white hover:shadow-md hover:scale-102"
                      } ${shouldShowExpanded ? "" : "justify-center"}`}
                  >
                    <item.icon className={`h-5 w-5 transition-all duration-300 ease-in-out ${isActive(item.path || "")
                      ? "text-gray-900 dark:text-gray-100"
                      : "text-gray-500 dark:text-gray-400"
                      }`} />
                    <span className={`ml-3 whitespace-nowrap transition-all duration-500 ease-in-out overflow-hidden ${shouldShowExpanded ? 'opacity-100 max-w-full' : 'opacity-0 max-w-0 ml-0'
                      }`}>
                      {item.title}
                    </span>
                  </Link>
                </li>
              )} */}

              {/* Option 4: Mystical Purple Theme */}
              {/* {item.submenu ? ( */}
              {/* Submenu Items */}
              {/* item.submenu.map((subItem) => (
                  <li key={subItem.title} className="relative py-0.5">
                    <Link
                      to={subItem.path}
                      onClick={handleItemClick}
                      className={`flex items-center rounded-sidebar px-3 py-2 text-sm font-medium transition-all duration-300 ease-in-out ${isActive(subItem.path)
                        ? "bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-lg transform scale-100 font-semibold"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-violet-400 hover:to-purple-500 hover:text-white hover:shadow-md hover:scale-102"
                        } ${shouldShowExpanded ? "" : "justify-center"}`}
                    >
                      <subItem.icon className={`h-5 w-5 transition-all duration-300 ease-in-out ${isActive(subItem.path)
                        ? "text-gray-900 dark:text-gray-100"
                        : "text-gray-500 dark:text-gray-400"
                        }`} />
                      <span className={`ml-3 whitespace-nowrap transition-all duration-500 ease-in-out overflow-hidden ${shouldShowExpanded ? 'opacity-100 max-w-full' : 'opacity-0 max-w-0 ml-0'
                        }`}>
                        {subItem.title}
                      </span>
                    </Link>
                  </li>
                ))
              ) : ( */}
              {/* Single Menu Item */}
              {/* <li className="relative">
                  <Link
                    to={item.path || "#"}
                    onClick={handleItemClick}
                    className={`flex items-center rounded-sidebar px-3 py-2 text-sm font-medium transition-all duration-300 ease-in-out ${isActive(item.path || "")
                      ? "bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-lg transform scale-100 font-semibold"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-violet-400 hover:to-purple-500 hover:text-white hover:shadow-md hover:scale-102"
                      } ${shouldShowExpanded ? "" : "justify-center"}`}
                  >
                    <item.icon className={`h-5 w-5 transition-all duration-300 ease-in-out ${isActive(item.path || "")
                      ? "text-gray-900 dark:text-gray-100"
                      : "text-gray-500 dark:text-gray-400"
                      }`} />
                    <span className={`ml-3 whitespace-nowrap transition-all duration-500 ease-in-out overflow-hidden ${shouldShowExpanded ? 'opacity-100 max-w-full' : 'opacity-0 max-w-0 ml-0'
                      }`}>
                      {item.title}
                    </span>
                  </Link>
                </li>
              )} */}

              {/* Option 5: Golden Hour Theme */}
              {/* {item.submenu ? ( */}
              {/* Submenu Items */}
              {/* item.submenu.map((subItem) => (
                  <li key={subItem.title} className="relative py-0.5">
                    <Link
                      to={subItem.path}
                      onClick={handleItemClick}
                      className={`flex items-center rounded-sidebar px-3 py-2 text-sm font-medium transition-all duration-300 ease-in-out ${isActive(subItem.path)
                        ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg transform scale-100 font-semibold"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-amber-400 hover:to-orange-500 hover:text-white hover:shadow-md hover:scale-102"
                        } ${shouldShowExpanded ? "" : "justify-center"}`}
                    >
                      <subItem.icon className={`h-5 w-5 transition-all duration-300 ease-in-out ${isActive(subItem.path)
                        ? "text-gray-900 dark:text-gray-100"
                        : "text-gray-500 dark:text-gray-400"
                        }`} />
                      <span className={`ml-3 whitespace-nowrap transition-all duration-500 ease-in-out overflow-hidden ${shouldShowExpanded ? 'opacity-100 max-w-full' : 'opacity-0 max-w-0 ml-0'
                        }`}>
                        {subItem.title}
                      </span>
                    </Link>
                  </li>
                ))
              ) : ( */}
              {/* Single Menu Item */}
              {/* <li className="relative">
                  <Link
                    to={item.path || "#"}
                    onClick={handleItemClick}
                    className={`flex items-center rounded-sidebar px-3 py-2 text-sm font-medium transition-all duration-300 ease-in-out ${isActive(item.path || "")
                      ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg transform scale-100 font-semibold"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-amber-400 hover:to-orange-500 hover:text-white hover:shadow-md hover:scale-102"
                      } ${shouldShowExpanded ? "" : "justify-center"}`}
                  >
                    <item.icon className={`h-5 w-5 transition-all duration-300 ease-in-out ${isActive(item.path || "")
                      ? "text-gray-900 dark:text-gray-100"
                      : "text-gray-500 dark:text-gray-400"
                      }`} />
                    <span className={`ml-3 whitespace-nowrap transition-all duration-500 ease-in-out overflow-hidden ${shouldShowExpanded ? 'opacity-100 max-w-full' : 'opacity-0 max-w-0 ml-0'
                      }`}>
                      {item.title}
                    </span>
                  </Link>
                </li>
              )} */}

              {/* Option 6: Monochromatic/Professional Theme */}
              {/* {item.submenu ? ( */}
              {/* Submenu Items */}
              {/* item.submenu.map((subItem) => (
                  <li key={subItem.title} className="relative py-0.5">
                    <Link
                      to={subItem.path}
                      onClick={handleItemClick}
                      className={`flex items-center rounded-sidebar px-3 py-2 text-sm font-medium transition-all duration-300 ease-in-out ${isActive(subItem.path)
                        ? "bg-gradient-to-r from-slate-600 to-gray-700 text-white shadow-lg transform scale-100 font-semibold"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-slate-500 hover:to-gray-600 hover:text-white hover:shadow-md hover:scale-102"
                        } ${shouldShowExpanded ? "" : "justify-center"}`}
                    >
                      <subItem.icon className={`h-5 w-5 transition-all duration-300 ease-in-out ${isActive(subItem.path)
                        ? "text-gray-900 dark:text-gray-100"
                        : "text-gray-500 dark:text-gray-400"
                        }`} />
                      <span className={`ml-3 whitespace-nowrap transition-all duration-500 ease-in-out overflow-hidden ${shouldShowExpanded ? 'opacity-100 max-w-full' : 'opacity-0 max-w-0 ml-0'
                        }`}>
                        {subItem.title}
                      </span>
                    </Link>
                  </li>
                ))
              ) : ( */}
              {/* Single Menu Item */}
              {/* <li className="relative">
                  <Link
                    to={item.path || "#"}
                    onClick={handleItemClick}
                    className={`flex items-center rounded-sidebar px-3 py-2 text-sm font-medium transition-all duration-300 ease-in-out ${isActive(item.path || "")
                      ? "bg-gradient-to-r from-slate-600 to-gray-700 text-white shadow-lg transform scale-100 font-semibold"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-slate-500 hover:to-gray-600 hover:text-white hover:shadow-md hover:scale-102"
                      } ${shouldShowExpanded ? "" : "justify-center"}`}
                  >
                    <item.icon className={`h-5 w-5 transition-all duration-300 ease-in-out ${isActive(item.path || "")
                      ? "text-gray-900 dark:text-gray-100"
                      : "text-gray-500 dark:text-gray-400"
                      }`} />
                    <span className={`ml-3 whitespace-nowrap transition-all duration-500 ease-in-out overflow-hidden ${shouldShowExpanded ? 'opacity-100 max-w-full' : 'opacity-0 max-w-0 ml-0'
                      }`}>
                      {item.title}
                    </span>
                  </Link>
                </li>
              )} */}
            </div>

          ))}
        </ul>
      </nav>
    </aside>
  )
}