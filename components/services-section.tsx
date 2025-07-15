"use client"

import { motion } from "framer-motion"
import { Code, Palette, Smartphone, Globe } from "lucide-react"

const services = [
  {
    icon: Code,
    title: "Full Stack Development",
    description: "Building complete web applications using Next.js, TypeScript, and modern backend technologies.",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Creating cross-platform mobile applications using React Native and Ionic frameworks.",
  },
  {
    icon: Globe,
    title: "Cloud Solutions",
    description: "Deploying and managing applications on AWS Cloud with Docker and CI/CD pipelines.",
  },
  {
    icon: Palette,
    title: "API Development",
    description: "Designing and implementing REST API microservices with Express.js and Laravel.",
  },
]

export default function ServicesSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  return (
    <section id="services" className="py-20 px-6 lg:px-12 bg-[#344058]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            My <span className="text-[#E9DAD5]">Services</span>
          </h2>
          <p className="text-[#B4B5B6] text-lg max-w-2xl mx-auto">
            I offer a comprehensive range of services to help bring your digital vision to life
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-[#1a1a1a] p-8 rounded-2xl border border-[#5E8789]/20 hover:border-[#5E8789] transition-all duration-300 group"
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="w-16 h-16 bg-[#5E8789]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#5E8789]/20 transition-colors duration-300">
                <service.icon className="w-8 h-8 text-[#5E8789]" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">{service.title}</h3>
              <p className="text-[#B4B5B6] leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
