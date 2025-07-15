"use client"

import { motion } from "framer-motion"
import { Briefcase, Calendar, ExternalLink } from "lucide-react"
import { useState } from "react"

const experiences = [
  {
    title: "Junior Software Developer",
    company: "PHILTECH INC",
    period: "February 2025 - Present",
    description:
      "Junior Fullstack Developer at PHILTECH BUSINESS GROUP — Focused on enhancing core system functions using Next.js, TypeScript, Prisma, MySQL, Vercel, Bluehost, and Paymongo.",
    achievements: [
      "XpressTravel — Hotel, Ferry, Airline booking with auto-generated client itinerary PDF",
      "XpressLoad — E-loading feature (regular load, Cignal, gaming pins) integrated via third-party REST APIs",
      "Enhanced Paymongo payment integration for credit top-up transactions",
      "Improved admin dashboard for transaction history tracking per merchant",
      "Developed credit transfer system, email notifications via Nodemailer",
      "Implemented electronic signature feature for ATM Go form applications",
    ],
    technologies: ["Next.js", "TypeScript", "Prisma", "MySQL", "AWS EC2", "Express.js", "Nginx"],
    showIframe: true,
  },
  {
    title: "IT Intern",
    company: "Bureau of Treasury",
    period: "Feb 2024 – May 2024",
    description: "Provided IT Technical Support services, assisting with system maintenance and user support.",
    achievements: [
      "Provided technical support to government employees",
      "Assisted with system maintenance and troubleshooting",
      "Gained experience in government IT infrastructure",
    ],
    technologies: ["Technical Support", "System Administration", "Troubleshooting"],
    showIframe: false,
  },
]

export default function ExperienceSection() {
  const [showIframe, setShowIframe] = useState<number | null>(null)

  return (
    <section id="experience" className="py-20 px-6 lg:px-12 bg-[#1a1a1a]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            My <span className="text-[#E9DAD5]">Experience</span>
          </h2>
          <p className="text-[#B4B5B6] text-lg max-w-2xl mx-auto">
            My professional journey and the projects I've worked on throughout my career
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-[#5E8789] hidden lg:block" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                className="relative flex flex-col lg:flex-row gap-8"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                {/* Timeline dot */}
                <div className="hidden lg:flex absolute left-6 w-5 h-5 bg-[#5E8789] rounded-full border-4 border-[#1a1a1a]" />

                <div className="lg:ml-20 bg-[#344058] p-8 rounded-2xl border border-[#5E8789]/20 hover:border-[#5E8789] transition-all duration-300 flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                    <h3 className="text-xl font-semibold text-white">{exp.title}</h3>
                    <div className="flex items-center gap-2 text-[#7AAAB5] mt-2 sm:mt-0">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <Briefcase className="w-4 h-4 text-[#5E8789]" />
                    <h4 className="text-[#E9DAD5] font-medium">{exp.company}</h4>
                    {exp.showIframe && (
                      <button
                        onClick={() => setShowIframe(showIframe === index ? null : index)}
                        className="ml-auto flex items-center gap-2 text-[#5E8789] hover:text-[#7AAAB5] transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span className="text-sm">View Project</span>
                      </button>
                    )}
                  </div>

                  <p className="text-[#B4B5B6] leading-relaxed mb-6">{exp.description}</p>

                  {/* Achievements */}
                  {exp.achievements && (
                    <div className="mb-6">
                      <h5 className="text-white font-medium mb-3">Key Achievements:</h5>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, achIndex) => (
                          <li key={achIndex} className="text-[#B4B5B6] text-sm flex items-start gap-2">
                            <span className="w-1.5 h-1.5 bg-[#5E8789] rounded-full mt-2 flex-shrink-0" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {exp.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-[#5E8789]/20 text-[#7AAAB5] rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Iframe for PHILTECH project */}
                  {exp.showIframe && showIframe === index && (
                    <motion.div
                      className="mt-6"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="bg-[#1a1a1a] p-4 rounded-lg border border-[#5E8789]/30">
                        <div className="flex items-center justify-between mb-4">
                          <h6 className="text-white font-medium">PHILTECH Business Group Platform</h6>
                          <a
                            href="https://app.philtechbusiness.ph/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#5E8789] hover:text-[#7AAAB5] transition-colors text-sm flex items-center gap-1"
                          >
                            <ExternalLink className="w-3 h-3" />
                            Open in new tab
                          </a>
                        </div>
                        <div className="relative w-full h-96 rounded-lg overflow-hidden border border-[#5E8789]/20">
                          <iframe
                            src="https://app.philtechbusiness.ph/"
                            className="w-full h-full"
                            title="PHILTECH Business Group Platform"
                            loading="lazy"
                          />
                        </div>
                        <p className="text-[#B4B5B6] text-sm mt-3">
                          Live preview of the PHILTECH Business Group platform I'm currently developing
                        </p>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
