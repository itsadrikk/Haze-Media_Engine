"use client"

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { UserButton } from '@clerk/nextjs'
import { Home, Image as ImageIcon, Video, Menu, X, CloudFog, Sun, Moon } from 'lucide-react'

function ThemeToggle() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark'
    document.documentElement.setAttribute('data-theme', savedTheme)
    setIsDark(savedTheme === 'dark')
  }, [])

  const toggleTheme = () => {
    const newTheme = isDark ? 'light' : 'dark'
    document.documentElement.setAttribute('data-theme', newTheme)
    localStorage.setItem('theme', newTheme)
    setIsDark(!isDark)
  }

  return (
    <button
      onClick={toggleTheme}
      className="btn btn-ghost btn-circle btn-sm text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
      title="Toggle theme"
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navItems = [
    { name: 'Videos Feed', href: '/home', icon: Home },
    { name: 'Social Share', href: '/social-share', icon: ImageIcon },
    { name: 'Upload Video', href: '/video-upload', icon: Video },
  ]

  return (
    <div className="min-h-screen flex bg-base-100 text-base-content font-sans">
      {/* Mobile Sidebar Toggle */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="btn btn-square btn-ghost bg-base-200 border border-base-300 text-base-content shadow-lg"
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar Backdrop for Mobile */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 bg-base-200/90 border-r border-base-300 flex flex-col transition-all duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'
        } lg:w-20 lg:hover:w-64 group overflow-hidden`}
      >
        {/* Brand Header - Clickable to /home */}
        <Link href="/home" className="p-6 border-b border-base-300 flex items-center gap-3 hover:opacity-90 transition-opacity whitespace-nowrap">
          <div className="p-2.5 bg-base-content text-base-100 rounded-xl shadow-inner flex items-center justify-center shrink-0">
            <CloudFog size={22} className="stroke-[2.2]" />
          </div>
          <div className="opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300">
            <h1 className="font-bold text-xl tracking-wider font-mono">HAZE</h1>
            <p className="text-xs text-base-content/60 tracking-wide">Media Engine</p>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? 'bg-base-content text-base-100 shadow-md font-semibold'
                    : 'text-base-content/70 hover:bg-base-300/60 hover:text-base-content'
                }`}
              >
                <Icon size={20} className="shrink-0" />
                <span className="opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300">
                  {item.name}
                </span>
              </Link>
            )
          })}
        </nav>

        {/* User Profile Footer */}
        <div className="p-4 border-t border-base-300 flex items-center gap-3 bg-base-100/45 whitespace-nowrap">
          <div className="shrink-0">
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-9 h-9 rounded-full border border-base-300 hover:border-base-content transition-colors",
                },
              }}
            />
          </div>
          <div className="text-sm opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300">
            <p className="font-semibold">Account</p>
            <p className="text-xs text-base-content/60">Active session</p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-base-100">
        {/* Top Navbar */}
        <header className="h-16 border-b border-base-300 bg-base-200/50 backdrop-blur-xl px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3 pl-12 lg:pl-0">
            <h2 className="text-lg font-semibold tracking-wide capitalize">
              {navItems.find((item) => item.href === pathname)?.name || 'Dashboard'}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link href="/video-upload" className="btn bg-base-300 text-base-content hover:bg-base-300/80 border border-base-300 btn-sm shadow-md gap-2 hidden sm:flex font-medium">
              <Video size={16} />
              <span>Upload Video</span>
            </Link>
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-9 h-9 rounded-full border border-base-300 hover:border-base-content transition-colors",
                },
              }}
            />
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 lg:p-10 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  )
}

