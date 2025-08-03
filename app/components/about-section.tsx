"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Users, Award, Globe } from "lucide-react"

export function AboutSection() {
  const values = [
    {
      icon: Heart,
      title: "Passion for Tradition",
      description: "Every dish tells a story of our heritage, prepared with love and respect for ancestral recipes.",
    },
    {
      icon: Users,
      title: "Community & Family",
      description: "We believe in bringing people together through the shared experience of exceptional food.",
    },
    {
      icon: Award,
      title: "Culinary Excellence",
      description: "Our commitment to quality ingredients and authentic preparation methods sets us apart.",
    },
    {
      icon: Globe,
      title: "Cultural Bridge",
      description: "We proudly share the rich culinary traditions of Ethiopia and Eritrea with the world.",
    },
  ]

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-amber-900 mb-6">Our Story</h2>
          <p className="text-xl text-amber-700 max-w-3xl mx-auto leading-relaxed">
            A journey of flavors, tradition, and hospitality that spans generations
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Image
              src="/placeholder.svg?height=500&width=600"
              alt="Restaurant founders in traditional Ethiopian attire"
              width={600}
              height={500}
              className="rounded-lg shadow-lg"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-serif text-amber-900">From Massawa to Your Table</h3>
            <p className="text-amber-700 leading-relaxed text-lg">
              Named after the historic port city of Massawa, our restaurant was born from a dream to share the authentic
              flavors of Ethiopian and Eritrean cuisine with our community. Founded in 2010 by the Tekle family, we have
              remained committed to preserving traditional cooking methods while creating an elegant dining experience.
            </p>
            <p className="text-amber-700 leading-relaxed text-lg">
              Our recipes have been passed down through four generations, each dish carefully crafted using time-honored
              techniques and the finest spices imported directly from the Horn of Africa. We believe that food is more
              than sustenance—it's a celebration of culture, family, and community.
            </p>
            <p className="text-amber-700 leading-relaxed text-lg">
              Today, Massawa Restaurant stands as a testament to our heritage, offering an authentic culinary journey
              that honors our ancestors while embracing the future of fine dining.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="text-center h-full bg-gradient-to-b from-amber-50 to-orange-50 border-amber-200 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <value.icon className="w-12 h-12 text-amber-900 mx-auto mb-4" />
                  <h4 className="text-xl font-semibold text-amber-900 mb-3">{value.title}</h4>
                  <p className="text-amber-700 leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
