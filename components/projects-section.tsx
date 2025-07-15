"use client"

import { motion } from "framer-motion"
import { ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const projects = [
  {
    title: "XpressTravel",
    description:
      "Comprehensive booking platform for hotels, ferries, and airlines with auto-generated client itinerary PDF generation.",
    image: "/placeholder.svg?height=300&width=500&text=XpressTravel",
    technologies: ["Next.js", "TypeScript", "Prisma", "MySQL", "PDF Generation"],
    features: ["Hotel Booking", "Ferry Booking", "Airline Booking", "PDF Itinerary", "Payment Integration"],
    status: "Live",
    category: "Web Application",
    demoUrl: "https://app.philtechbusiness.ph/",
    githubUrl: "#",
  },
  {
    title: "XpressLoad",
    description: "E-loading platform for regular load, Cignal, and gaming pins integrated with third-party REST APIs.",
    image: "/placeholder.svg?height=300&width=500&text=XpressLoad",
    technologies: ["Express.js", "AWS EC2", "Nginx", "REST APIs", "MySQL"],
    features: ["Regular Load", "Cignal Load", "Gaming Pins", "Third-party APIs", "AWS Deployment"],
    status: "Live",
    category: "E-commerce",
    demoUrl: "https://app.philtechbusiness.ph/",
    githubUrl: "#",
  },
  {
    title: "ATM Go Forms",
    description:
      "Electronic signature system for ATM applications with automated PDF generation and client e-signatures.",
    image: "/placeholder.svg?height=300&width=500&text=ATM+Go",
    technologies: ["Next.js", "Electronic Signature", "PDF Generation", "Nodemailer"],
    features: ["E-Signature", "PDF Generation", "Email Notifications", "Form Processing"],
    status: "Live",
    category: "Business Tool",
    demoUrl: "https://app.philtechbusiness.ph/",
    githubUrl: "#",
  },
  {
    title: "Admin Dashboard",
    description: "Comprehensive admin panel for transaction history tracking, merchant management, and analytics.",
    image: "/placeholder.svg?height=300&width=500&text=Admin+Dashboard",
    technologies: ["React.js", "TypeScript", "Charts.js", "MySQL", "Express.js"],
    features: ["Transaction Tracking", "Merchant Management", "Analytics", "Real-time Updates"],
    status: "Live",
    category: "Dashboard",
    demoUrl: "https://app.philtechbusiness.ph/",
    githubUrl: "#",
  },
]

export default function ProjectsSection() {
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
    <section id="projects" className="py-20 px-6 lg:px-12 bg-[#344058]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Featured <span className="text-[#E9DAD5]">Projects</span>
          </h2>
          <p className="text-[#B4B5B6] text-lg max-w-2xl mx-auto">
            Here are some of the projects I've worked on at PHILTECH Business Group
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-[#1a1a1a] rounded-2xl overflow-hidden border border-[#5E8789]/20 hover:border-[#5E8789] transition-all duration-300 group"
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  width={500}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-[#5E8789] text-white text-sm rounded-full">{project.status}</span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-[#1a1a1a]/80 text-[#E9DAD5] text-sm rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-3">{project.title}</h3>
                <p className="text-[#B4B5B6] leading-relaxed mb-4">{project.description}</p>

                {/* Features */}
                <div className="mb-4">
                  <h4 className="text-[#E9DAD5] font-medium mb-2 text-sm">Key Features:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.features.map((feature, featureIndex) => (
                      <span key={featureIndex} className="px-2 py-1 bg-[#344058] text-[#7AAAB5] text-xs rounded-md">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="text-[#E9DAD5] font-medium mb-2 text-sm">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-[#5E8789]/20 text-[#5E8789] text-xs rounded-full font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
