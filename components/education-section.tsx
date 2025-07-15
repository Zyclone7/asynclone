"use client"

import { motion } from "framer-motion"
import { GraduationCap } from "lucide-react"

const education = [
  {
    icon: GraduationCap,
    degree: "Bachelor of Science in Information Technology",
    institution: "Zamboanga Peninsula Polytechnic State University",
    year: "2020 - 2024",
    description:
      "Graduated with comprehensive knowledge in software development, database management, and system administration. Focused on web technologies and cloud computing.",
  },
]

export default function EducationSection() {
  return (
    <section id="education" className="py-20 px-6 lg:px-12 bg-[#344058]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            My <span className="text-[#E9DAD5]">Education</span>
          </h2>
          <p className="text-[#B4B5B6] text-lg max-w-2xl mx-auto">
            My educational journey and continuous learning in technology and development
          </p>
        </motion.div>

        <div className="space-y-8">
          {education.map((item, index) => (
            <motion.div
              key={index}
              className="bg-[#1a1a1a] p-8 rounded-2xl border border-[#5E8789]/20 hover:border-[#5E8789] transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                <div className="w-16 h-16 bg-[#5E8789]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-8 h-8 text-[#5E8789]" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                    <h3 className="text-xl font-semibold text-white">{item.degree}</h3>
                    <span className="text-[#7AAAB5] font-medium">{item.year}</span>
                  </div>
                  <h4 className="text-[#E9DAD5] font-medium mb-3">{item.institution}</h4>
                  <p className="text-[#B4B5B6] leading-relaxed">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
