"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Leaf, Flame } from "lucide-react"

export function MenuSection() {
  const menuCategories = [
    {
      title: "Appetizers & Starters",
      description: "Traditional beginnings to your culinary journey",
      items: [
        {
          name: "Samosa (ሳምቡሳ)",
          description:
            "Thin triangular dough stuffed with spiced vegetables and herbs or lentils, lightly deep fried until golden brown",
          price: "€3.50",
          vegetarian: true,
        },
      ],
    },
    {
      title: "Chicken Dishes (ዶሮ)",
      description: "Traditional chicken preparations with authentic spices",
      items: [
        {
          name: "ጽብሒ ደርሆ (Chicken Curry)",
          description: "Tender chicken drumstick in spicy berbere sauce with onions, garlic, ginger and hardboiled egg",
          price: "€17.00",
          glutenFree: true,
          signature: true,
          spicy: true,
        },
        {
          name: "ናይ ደርሆ ኣልጫ (Chicken Alicha)",
          description: "Chicken drumstick in mild turmeric sauce with onions, garlic, ginger and hardboiled egg",
          price: "€17.00",
          glutenFree: true,
        },
      ],
    },
    {
      title: "Beef Specialties (ሥጋ)",
      description: "Premium beef dishes prepared with traditional methods",
      items: [
        {
          name: "Massawa Special Menu",
          description:
            "Mixed platter of three meat and chicken dishes, served with five vegetable side dishes and ayib cheese",
          price: "€19.00",
          glutenFree: true,
          signature: true,
        },
        {
          name: "Keyh Xbhi (Red Meat Stew)",
          description: "Tender beef cubes simmered in rich berbere sauce with traditional Ethiopian spices",
          price: "€16.50",
          glutenFree: true,
          signature: true,
          spicy: true,
        },
        {
          name: "Yeshekla Tibs (Clay Pot Tibs)",
          description:
            "Tender beef marinated with special sauce, sizzling with onion, rosemary, jalapeño and fresh garlic",
          price: "€18.00",
          glutenFree: true,
          signature: true,
          spicy: true,
        },
        {
          name: "Gored Gored (Raw Beef)",
          description: "Cubed tender beef marinated with purified herbed butter sauce and blended spicy pepper",
          price: "€17.50",
          glutenFree: true,
          spicy: true,
        },
        {
          name: "Massawa Special Kitfo",
          description:
            "Ethiopian steak tartare seasoned with purified herbed butter sauce & mitmita spice, served with ayib cheese",
          price: "€18.00",
          glutenFree: true,
          signature: true,
        },
      ],
    },
    {
      title: "Lamb Dishes (በግ)",
      description: "Succulent lamb preparations with aromatic spices",
      items: [
        {
          name: "Ye Beg Tibs (Lamb Tibs)",
          description: "Succulent pieces of fresh lamb sautéed with onions, green pepper, tomato and rosemary",
          price: "€17.00",
          glutenFree: true,
        },
        {
          name: "Awaze Tibs (Spicy Lamb Tibs)",
          description:
            "Succulent pieces of fresh lamb sautéed with hot pepper, onions, green pepper, tomato and rosemary",
          price: "€17.00",
          glutenFree: true,
          spicy: true,
        },
        {
          name: "Gomen Besiga (Lamb with Collard Greens)",
          description: "Lamb cooked with kale, purified herbed butter, garlic, ginger, onions and green pepper",
          price: "€17.50",
          glutenFree: true,
        },
        {
          name: "Alicha Siga Wot (Mild Lamb Stew)",
          description: "Lamb stew in mild purified herbed butter sauce with onion, garlic, ginger and turmeric",
          price: "€18.00",
          glutenFree: true,
        },
        {
          name: "Qey Siga Wot (Spicy Lamb Stew)",
          description: "Hot and spicy lamb stew in hot and thick berbere sauce and purified herbed butter",
          price: "€17.50",
          glutenFree: true,
          spicy: true,
        },
      ],
    },
    {
      title: "Vegetarian Dishes (የፆም ምግብ)",
      description: "Plant-based traditional dishes full of flavor",
      items: [
        {
          name: "Vegetarian Special (በያይነቱ)",
          description: "Pumpkin dish with red lentils, sesame, chickpeas, mixed vegetables, spinach and ayib cheese",
          price: "€18.50",
          vegetarian: true,
          signature: true,
        },
        {
          name: "Yeduba Wot (Pumpkin Stew)",
          description:
            "Cooked pumpkin with Ethiopian spices, served with injera, ayib cheese, vegetables, lentils, beetroots and salad",
          price: "€15.00",
          vegetarian: true,
          glutenFree: true,
        },
        {
          name: "Tegamino (Clay Pot Chickpeas)",
          description: "Roasted and powdered chickpeas (Shuro) simmered in our unique clay pot with mild berbere sauce",
          price: "€14.00",
          vegetarian: true,
          glutenFree: true,
        },
        {
          name: "Yemisir Wot (Red Lentil Stew)",
          description: "Pureed red split lentils simmered in our own spicy berbere sauce",
          price: "€14.00",
          vegetarian: true,
          glutenFree: true,
          spicy: true,
        },
        {
          name: "Kik Alicha (Yellow Split Peas)",
          description: "Yellow split peas cooked with turmeric, ginger, and mild spices",
          price: "€13.50",
          vegetarian: true,
          glutenFree: true,
        },
        {
          name: "Gomen Wot (Collard Greens)",
          description: "Chopped collard greens simmered with onions, garlic, ginger and traditional Ethiopian spices",
          price: "€15.00",
          vegetarian: true,
          glutenFree: true,
        },
        {
          name: "Ataklit Wot (Mixed Vegetables)",
          description: "Cabbage, carrots and potatoes simmered with onions, garlic and ginger",
          price: "€15.00",
          vegetarian: true,
          glutenFree: true,
        },
      ],
    },
    {
      title: "Traditional Beverages",
      description: "Authentic drinks to complement your meal",
      items: [
        {
          name: "Tej (ጠጅ)",
          description: "Traditional Ethiopian honey wine, homemade according to ancient recipes",
          price: "€4.00/glass",
          vegetarian: true,
          glutenFree: true,
          signature: true,
        },
        {
          name: "Ethiopian & Eritrean Coffee Ceremony",
          description:
            "Traditional three-round coffee ceremony prepared and served with full ceremony. Please order in advance.",
          price: "€16.50",
          vegetarian: true,
          glutenFree: true,
          signature: true,
        },
        {
          name: "Ethiopian & Eritrean Tea",
          description: "Traditional tea blend with aromatic spices and herbs",
          price: "€2.80",
          vegetarian: true,
          glutenFree: true,
        },
        {
          name: "Fresh East African Coffee (2 persons)",
          description: "Freshly brewed traditional East African coffee",
          price: "€15.50",
          vegetarian: true,
        },
        {
          name: "Fresh East African Coffee (3 persons)",
          description: "Freshly brewed traditional East African coffee",
          price: "€16.50",
          vegetarian: true,
        },
        {
          name: "Fresh East African Coffee (4 persons)",
          description: "Freshly brewed traditional East African coffee",
          price: "€18.50",
          vegetarian: true,
        },
      ],
    },
    {
      title: "Hot Beverages",
      description: "Warm drinks to accompany your meal",
      items: [
        {
          name: "Coffee",
          description: "Regular coffee",
          price: "€2.65",
          vegetarian: true,
        },
        {
          name: "Tea",
          description: "Regular tea",
          price: "€2.00",
          vegetarian: true,
        },
        {
          name: "Espresso",
          description: "Strong Italian espresso",
          price: "€2.85",
          vegetarian: true,
        },
        {
          name: "Macchiato",
          description: "Espresso with a dash of milk",
          price: "€2.95",
          vegetarian: true,
        },
        {
          name: "Latte Macchiato",
          description: "Layered coffee drink with steamed milk",
          price: "€3.00",
          vegetarian: true,
        },
        {
          name: "Cappuccino",
          description: "Espresso with steamed milk and foam",
          price: "€3.10",
          vegetarian: true,
        },
        {
          name: "Fresh Mint Tea",
          description: "Refreshing mint tea",
          price: "€2.95",
          vegetarian: true,
        },
        {
          name: "Hot Chocolate",
          description: "Rich hot chocolate",
          price: "€2.95",
          vegetarian: true,
        },
      ],
    },
    {
      title: "Specialty Beers",
      description: "Traditional and flavored beers",
      items: [
        {
          name: "Ma Suwa",
          description: "Traditional Ethiopian beer",
          price: "€4.00",
          vegetarian: true,
        },
        {
          name: "Melotti (Asmara)",
          description: "Eritrean beer from Asmara",
          price: "€4.00",
          vegetarian: true,
        },
        {
          name: "Ma Suwa Coconut",
          description: "Ma Suwa with coconut flavor",
          price: "€4.00",
          vegetarian: true,
        },
        {
          name: "Ma Suwa Banana",
          description: "Ma Suwa with banana flavor",
          price: "€4.00",
          vegetarian: true,
        },
        {
          name: "Ma Suwa Mango",
          description: "Ma Suwa with mango flavor",
          price: "€4.00",
          vegetarian: true,
        },
      ],
    },
    {
      title: "Red Wines",
      description: "Selection of red wines",
      items: [
        {
          name: "Cabernet",
          description: "Full-bodied red wine",
          price: "€23.95",
          vegetarian: true,
        },
        {
          name: "Sauvignon",
          description: "Rich red wine",
          price: "€23.95",
          vegetarian: true,
        },
        {
          name: "Port",
          description: "Sweet fortified wine",
          price: "€23.95",
          vegetarian: true,
        },
      ],
    },
    {
      title: "Breakfast & Lunch",
      description: "Morning and afternoon specialties",
      items: [
        {
          name: "Banie Mis Formaggio",
          description: "Cheese sandwich",
          price: "€4.00",
          vegetarian: true,
        },
        {
          name: "Banie Mis Tonno",
          description: "Tuna sandwich with onion, tomato, corn and Spanish peppers",
          price: "€5.50",
        },
        {
          name: "Banie Mis Inkaqho",
          description: "Fried egg sandwich with onion, tomato and Spanish peppers",
          price: "€7.30",
          vegetarian: true,
        },
        {
          name: "Banie Mis Kulwa (Spicy or Mild)",
          description: "Sandwich filled with beef, tomato, onions and peppers",
          price: "€6.00",
          spicy: true,
        },
        {
          name: "Frittata",
          description: "Fried eggs prepared with onion, tomato, peppers and Spanish peppers",
          price: "€8.50",
          vegetarian: true,
        },
        {
          name: "Ful (with bread)",
          description: "Mashed fava beans prepared with onion, olive oil, tomato and served with bread",
          price: "€10.50",
          vegetarian: true,
        },
        {
          name: "Ful (with feta & egg)",
          description: "Mashed fava beans with onion, olive oil, feta cheese, egg, tomato and served with bread",
          price: "€9.50",
          vegetarian: true,
        },
        {
          name: "Kitcha Fit Fit",
          description: "Fresh crispy East African bread, prepared with spiced chili powder and clarified butter",
          price: "€11.50",
          vegetarian: true,
          spicy: true,
        },
        {
          name: "Injera Fit Fit Zigni",
          description: "A spicy beef stew mixed with injera bread",
          price: "€13.50",
          spicy: true,
        },
      ],
    },
  ]

  return (
    <section id="menu" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-amber-900 mb-6">Our Menu</h2>
          <p className="text-xl text-amber-700 max-w-3xl mx-auto leading-relaxed">
            Each dish is crafted with the finest ingredients and traditional techniques, bringing you the authentic
            flavors of the Horn of Africa
          </p>
        </motion.div>

        <div className="space-y-16">
          {menuCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-8">
                <h3 className="text-3xl font-serif text-amber-900 mb-3">{category.title}</h3>
                <p className="text-amber-700 text-lg">{category.description}</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.items.map((item, itemIndex) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: itemIndex * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="h-full bg-gradient-to-b from-amber-50 to-orange-50 border-amber-200 hover:shadow-lg transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="text-xl font-semibold text-amber-900">{item.name}</h4>
                          <span className="text-xl font-bold text-amber-900">{item.price}</span>
                        </div>

                        <p className="text-amber-700 mb-4 leading-relaxed">{item.description}</p>

                        <div className="flex gap-2 flex-wrap">
                          {item.signature && <Badge className="bg-amber-900 text-white">Signature</Badge>}
                          {item.vegetarian && (
                            <Badge variant="outline" className="border-green-600 text-green-600">
                              <Leaf className="w-3 h-3 mr-1" />
                              Vegetarian
                            </Badge>
                          )}
                          {item.glutenFree && (
                            <Badge variant="outline" className="border-blue-600 text-blue-600">
                              Gluten Free
                            </Badge>
                          )}
                          {item.spicy && (
                            <Badge variant="outline" className="border-red-600 text-red-600">
                              <Flame className="w-3 h-3 mr-1" />
                              Spicy
                            </Badge>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
