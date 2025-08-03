"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, MapPin, Phone, Award, Users, Heart } from "lucide-react"
import { Navigation } from "./components/navigation"
import { LoadingScreen } from "./components/loading-screen"
import { ReservationModal } from "./components/reservation-modal"
import { MenuSection } from "./components/menu-section"
import { Gallery } from "./components/gallery"
import { AboutSection } from "./components/about-section"
import { HeroSlideshow } from "./components/hero-slideshow"

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true)
  const [showReservation, setShowReservation] = useState(false)

  const heroImages = [
    "/images/massawa-1.png",
    "/images/massawa-2.png",
    "/images/massawa-3.png",
    "/images/massawa-4.png",
    "/images/massawa-5.png",
  ]

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50">
      <Navigation onReservationClick={() => setShowReservation(true)} />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <HeroSlideshow images={heroImages} interval={6000} />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight drop-shadow-lg [text-shadow:2px_2px_4px_rgba(0,0,0,0.8)]"
          >
            Where Tradition
            <br />
            <span className="text-amber-200">Meets the Table</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="text-xl md:text-2xl text-white mb-8 font-light leading-relaxed drop-shadow-lg [text-shadow:1px_1px_3px_rgba(0,0,0,0.7)]"
          >
            Experience the authentic flavors of Ethiopia and Eritrea
            <br />
            in an atmosphere of refined elegance
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size="lg"
              onClick={() => setShowReservation(true)}
              className="bg-amber-900 hover:bg-amber-800 text-white px-8 py-4 text-lg font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Reserve Your Table
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-2 border-white text-white hover:bg-white hover:text-amber-900 px-8 py-4 text-lg font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-transparent"
            >
              <Link href="#menu">Explore Menu</Link>
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 1.8 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        >
          <div className="animate-bounce">
            <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse" />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="text-center p-8 bg-white/80 backdrop-blur-sm border-amber-200 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="pt-6">
                  <Award className="w-12 h-12 text-amber-900 mx-auto mb-4" />
                  <h3 className="text-2xl font-serif text-amber-900 mb-4">Award-Winning Cuisine</h3>
                  <p className="text-amber-700 leading-relaxed">
                    Recognized for our authentic preparation and innovative presentation of traditional dishes
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="text-center p-8 bg-white/80 backdrop-blur-sm border-amber-200 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="pt-6">
                  <Users className="w-12 h-12 text-amber-900 mx-auto mb-4" />
                  <h3 className="text-2xl font-serif text-amber-900 mb-4">Intimate Atmosphere</h3>
                  <p className="text-amber-700 leading-relaxed">
                    Carefully curated ambiance that celebrates culture while providing modern comfort
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <Card className="text-center p-8 bg-white/80 backdrop-blur-sm border-amber-200 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="pt-6">
                  <Heart className="w-12 h-12 text-amber-900 mx-auto mb-4" />
                  <h3 className="text-2xl font-serif text-amber-900 mb-4">Family Heritage</h3>
                  <p className="text-amber-700 leading-relaxed">
                    Recipes passed down through generations, prepared with love and respect for tradition
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <MenuSection />
      <Gallery />
      <AboutSection />

      {/* Contact Section */}
      <section className="py-20 bg-gradient-to-r from-amber-900 to-orange-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-8">Visit Us</h2>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="flex flex-col items-center">
                <MapPin className="w-8 h-8 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Location</h3>
                <p className="text-amber-100">
                  Amsterdamsestraatweg 54
                  <br />
                  3513 AG Utrecht
                  <br />
                  Netherlands
                </p>
              </div>
              <div className="flex flex-col items-center">
                <Phone className="w-8 h-8 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Reservations</h3>
                <p className="text-amber-100">06 24834382</p>
              </div>
              <div className="flex flex-col items-center">
                <Clock className="w-8 h-8 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Hours</h3>
                <p className="text-amber-100">
                  Mon-Sun: 4:00 PM - 10:00 PM
                  <br />
                  Call for reservations
                </p>
              </div>
            </div>
            <Button
              size="lg"
              onClick={() => setShowReservation(true)}
              className="bg-white text-amber-900 hover:bg-amber-50 px-8 py-4 text-lg font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Make a Reservation
            </Button>
          </motion.div>
        </div>
      </section>

      <ReservationModal isOpen={showReservation} onClose={() => setShowReservation(false)} />
    </div>
  )
}
