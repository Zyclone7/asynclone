"use client"

import { useState } from "react"

import { motion } from "framer-motion"
import Image from "next/image"

const skills = [
  {
    name: "JavaScript",
    logo: "/Frameworks/js.png?height=60&width=60&text=JS",
    category: "Language",
  },
  {
    name: "TypeScript",
    logo: "/Frameworks/ts.png?height=60&width=60&text=TS",
    category: "Language",
  },
  {
    name: "React.js",
    logo: "/Frameworks/react.png?height=60&width=60&text=React",
    category: "Framework",
  },
  {
    name: "Next.js",
    logo: "/Frameworks/next.png?height=60&width=60&text=Next",
    category: "Framework",
  },
  {
    name: "Node.js",
    logo: "/Frameworks/node.png?height=60&width=60&text=Node",
    category: "Runtime",
  },
  {
    name: "Express.js",
    logo: "/Frameworks/express.png?height=60&width=60&text=Express",
    category: "Framework",
  },
  {
    name: "PHP",
    logo: "/Frameworks/php.png?height=60&width=60&text=PHP",
    category: "Language",
  },
  {
    name: "Laravel",
    logo: "/Frameworks/laravel.png?height=60&width=60&text=Laravel",
    category: "Framework",
  },
  {
    name: "Python",
    logo: "/Frameworks/python.jpeg?height=60&width=60&text=Python",
    category: "Language",
  },
  {
    name: "MySQL",
    logo: "/Frameworks/mysql.png?height=60&width=60&text=MySQL",
    category: "Database",
  },
  {
    name: "Prisma",
    logo: "/Frameworks/prisma.png?height=60&width=60&text=Prisma",
    category: "ORM",
  },
  {
    name: "AWS",
    logo: "/Frameworks/aws.png?height=60&width=60&text=AWS",
    category: "Cloud",
  },
  {
    name: "Docker",
    logo: "/Frameworks/docker.png?height=60&width=60&text=Docker",
    category: "DevOps",
  },
  {
    name: "Git",
    logo: "/Frameworks/git.png?height=60&width=60&text=Git",
    category: "Version Control",
  },
  {
    name: "Tailwind CSS",
    logo: "/Frameworks/tailwind.png?height=60&width=60&text=Tailwind",
    category: "Styling",
  },
  {
    name: "React Native",
    logo: "/Frameworks/native.png?height=60&width=60&text=RN",
    category: "Mobile",
  },
]

const categories = ["All", "Language", "Framework", "Database", "Cloud", "DevOps", "Mobile"]

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredSkills =
    selectedCategory === "All" ? skills : skills.filter((skill) => skill.category === selectedCategory)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  }

  return (
    <section id="skills" className="py-20 px-6 lg:px-12 bg-[#1a1a1a]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            My <span className="text-[#E9DAD5]">Skills</span>
          </h2>
          <p className="text-[#B4B5B6] text-lg max-w-2xl mx-auto mb-8">
            Technologies and tools I use to create amazing digital experiences
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-[#5E8789] text-white"
                    : "bg-[#344058] text-[#B4B5B6] hover:bg-[#5E8789]/20 hover:text-white"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          key={selectedCategory} // Re-trigger animation when category changes
        >
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={`${skill.name}-${selectedCategory}`}
              className="group bg-[#344058] p-6 rounded-2xl border border-[#5E8789]/20 hover:border-[#5E8789] transition-all duration-300 flex flex-col items-center text-center"
              variants={itemVariants}
              whileHover={{
                y: -10,
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(94, 135, 137, 0.2)",
              }}
            >
              <div className="w-16 h-16 mb-4 relative group-hover:scale-110 transition-transform duration-300">
                <Image
                  src={skill.logo || "/Frameworks"}
                  alt={`${skill.name} logo`}
                  width={64}
                  height={64}
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="text-white font-semibold text-sm mb-1">{skill.name}</h3>
              <p className="text-[#7AAAB5] text-xs">{skill.category}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
