"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"

interface NavigationProps {
  onReservationClick: () => void
}

export function Navigation({ onReservationClick }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { href: "#home", label: "Home" },
    { href: "#menu", label: "Menu" },
    { href: "#gallery", label: "Gallery" },
    { href: "#about", label: "About" },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="#home" className="flex items-center space-x-3">
            <Image
              src="/images/massawa-logo.png"
              alt="Massawa Restaurant"
              width={50}
              height={50}
              className="rounded-full"
            />
            <div className="hidden sm:block">
              <h1 className={`text-xl font-serif font-bold ${isScrolled ? "text-amber-900" : "text-white"}`}>
                Massawa
              </h1>
              <p className={`text-sm ${isScrolled ? "text-amber-700" : "text-amber-100"}`}>Restaurant</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-lg font-medium transition-colors duration-300 hover:text-amber-600 ${
                  isScrolled ? "text-amber-900" : "text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Button
              onClick={onReservationClick}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                isScrolled ? "bg-amber-900 hover:bg-amber-800 text-white" : "bg-white text-amber-900 hover:bg-amber-50"
              }`}
            >
              Reserve Table
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={`md:hidden ${isScrolled ? "text-amber-900" : "text-white"}`}
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-white">
              <div className="flex flex-col space-y-6 mt-8">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-xl font-medium text-amber-900 hover:text-amber-600 transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
                <Button
                  onClick={() => {
                    onReservationClick()
                    setIsMobileMenuOpen(false)
                  }}
                  className="bg-amber-900 hover:bg-amber-800 text-white px-6 py-3 rounded-full font-medium"
                >
                  Reserve Table
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.nav>
  )
}
