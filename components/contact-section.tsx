"use client"

import type React from "react"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, Send } from "lucide-react"
import { useState } from "react"

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)

    // Use Gian Carlo's email for form submission
    const mailtoLink = `mailto:gianpilla9@gmail.com?subject=New Contact Form Submission&body=Name: ${formData.name}%0AEmail: ${formData.email}%0AMessage: ${formData.message}`
    window.location.href = mailtoLink
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="py-20 px-6 lg:px-12 bg-[#344058]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Get In <span className="text-[#E9DAD5]">Touch</span>
          </h2>
          <p className="text-[#B4B5B6] text-lg max-w-2xl mx-auto">
            Ready to start your next project? Let's work together to create something amazing
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="bg-[#1a1a1a] p-8 rounded-2xl border border-[#5E8789]/20">
              <h3 className="text-2xl font-semibold text-white mb-6">Let's Connect</h3>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#5E8789]/10 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-[#5E8789]" />
                  </div>
                  <div>
                    <p className="text-[#B4B5B6] text-sm">Email</p>
                    <p className="text-white font-medium">gianpilla9@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#5E8789]/10 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-[#5E8789]" />
                  </div>
                  <div>
                    <p className="text-[#B4B5B6] text-sm">Phone</p>
                    <p className="text-white font-medium">+639396064120</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#5E8789]/10 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-[#5E8789]" />
                  </div>
                  <div>
                    <p className="text-[#B4B5B6] text-sm">Location</p>
                    <p className="text-white font-medium">Zamboanga City, Philippines</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="bg-[#1a1a1a] p-8 rounded-2xl border border-[#5E8789]/20 space-y-6">
              <div>
                <label htmlFor="name" className="block text-white font-medium mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#344058] border border-[#5E8789]/30 rounded-lg text-white placeholder-[#B4B5B6] focus:border-[#5E8789] focus:outline-none transition-colors"
                  placeholder="Your name"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-white font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#344058] border border-[#5E8789]/30 rounded-lg text-white placeholder-[#B4B5B6] focus:border-[#5E8789] focus:outline-none transition-colors"
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-white font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full px-4 py-3 bg-[#344058] border border-[#5E8789]/30 rounded-lg text-white placeholder-[#B4B5B6] focus:border-[#5E8789] focus:outline-none transition-colors resize-none"
                  placeholder="Tell me about your project..."
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-[#5E8789] hover:bg-[#7AAAB5] text-white py-3 rounded-lg transition-colors duration-300 flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Send Message
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
