"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { useState } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { X } from "lucide-react"

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const galleryImages = [
    {
      src: "/placeholder.svg?height=400&width=600",
      alt: "Elegant dining room with traditional Ethiopian decor",
      category: "Interior",
    },
    {
      src: "/placeholder.svg?height=400&width=600",
      alt: "Beautifully plated Doro Wat with injera",
      category: "Cuisine",
    },
    {
      src: "/placeholder.svg?height=400&width=600",
      alt: "Traditional coffee ceremony setup",
      category: "Culture",
    },
    {
      src: "/placeholder.svg?height=400&width=600",
      alt: "Chef preparing traditional dishes",
      category: "Kitchen",
    },
    {
      src: "/placeholder.svg?height=400&width=600",
      alt: "Intimate dining area with warm lighting",
      category: "Interior",
    },
    {
      src: "/placeholder.svg?height=400&width=600",
      alt: "Colorful vegetarian platter",
      category: "Cuisine",
    },
    {
      src: "/placeholder.svg?height=400&width=600",
      alt: "Traditional Ethiopian artifacts and art",
      category: "Culture",
    },
    {
      src: "/placeholder.svg?height=400&width=600",
      alt: "Private dining room for special occasions",
      category: "Interior",
    },
  ]

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-amber-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-amber-900 mb-6">Gallery</h2>
          <p className="text-xl text-amber-700 max-w-3xl mx-auto leading-relaxed">
            Step into our world of culinary artistry and cultural heritage
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
              onClick={() => setSelectedImage(image.src)}
            >
              <div className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
                <Image
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  width={600}
                  height={400}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-sm font-medium mb-1">{image.category}</p>
                  <p className="text-xs">{image.alt}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-0 bg-transparent border-none">
          {selectedImage && (
            <div className="relative">
              <Image
                src={selectedImage || "/placeholder.svg"}
                alt="Gallery image"
                width={800}
                height={600}
                className="w-full h-auto rounded-lg"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
