"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Linkedin,
  Github,
  Twitter,
  Instagram,
  Download,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";

const roles = ["Full Stack Developer", "Web Developer"];

export default function EnhancedHero({
  scrollToSection,
}: {
  scrollToSection: (section: string) => void;
}) {
  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const circleVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 1,
        ease: "easeOut",
        delay: 0.3,
      },
    },
  };

  const socialVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
    hover: {
      scale: 1.1,
      transition: {
        duration: 0.2,
      },
    },
  };

  return (
    <div
      id="home"
      className="min-h-screen flex flex-col lg:flex-row items-center justify-between px-6 lg:px-12 py-12 lg:py-20 relative"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#5E8789]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#7AAAB5]/5 rounded-full blur-3xl" />
      </div>

      {/* Left Side - Profile Image */}
      <motion.div
        className="relative w-80 h-80 lg:w-96 lg:h-96 mb-12 lg:mb-0 z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Animated Circle Background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-[#5E8789] to-[#7AAAB5] rounded-full"
          variants={circleVariants}
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />

        {/* Inner rotating ring */}
        <motion.div
          className="absolute inset-2 border-4 border-dashed border-[#E9DAD5]/30 rounded-full"
          animate={{
            rotate: -360,
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />

        {/* Profile Image */}
        <motion.div
          className="absolute inset-6 rounded-full overflow-hidden border-4 border-white/10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <Image
            src="/Gian.jpg?height=400&width=400"
            alt="Gian Carlo Pilla - Full Stack Developer"
            width={400}
            height={400}
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Floating badges */}
        <motion.div
          className="absolute -top-4 -right-4 bg-[#5E8789] text-white px-3 py-1 rounded-full text-sm font-medium"
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          Available for hire
        </motion.div>
      </motion.div>

      {/* Right Side - Content */}
      <motion.div
        className="flex-1 lg:ml-16 text-center lg:text-left max-w-2xl z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="mb-6" variants={itemVariants}>
          <span className="inline-block px-4 py-2 bg-[#5E8789]/10 text-[#5E8789] rounded-full text-sm font-medium mb-4">
            👋 Hello, I'm
          </span>
        </motion.div>

        <motion.h1
          className="text-4xl lg:text-6xl font-bold mb-4"
          variants={itemVariants}
        >
          <span className="text-white">Gian Carlo</span>{" "}
          <span className="text-[#E9DAD5]">Pilla</span>
        </motion.h1>

        <motion.div
          className="text-2xl lg:text-3xl mb-8 h-12"
          variants={itemVariants}
        >
          <span className="text-white">I'm a </span>
          <motion.span
            key={currentRole}
            className="text-[#E9DAD5] font-semibold"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            {roles[currentRole]}
          </motion.span>
        </motion.div>

        <motion.p
          className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl"
          variants={itemVariants}
        >
          Junior Software Developer,specializing in Next.js, TypeScript, and
          cloud technologies. Passionate about creating innovative web solutions
          and building scalable applications that make a difference.
        </motion.p>

        {/* Quick Info Cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
          variants={itemVariants}
        >
          <div className="bg-[#344058]/50 p-4 rounded-lg border border-[#5E8789]/20">
            <div className="flex items-center gap-2 text-[#7AAAB5]">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">Zamboanga City, PH</span>
            </div>
          </div>
          <div className="bg-[#344058]/50 p-4 rounded-lg border border-[#5E8789]/20">
            <div className="flex items-center gap-2 text-[#7AAAB5]">
              <Mail className="w-4 h-4" />
              <span className="text-sm">Available</span>
            </div>
          </div>
          <div className="bg-[#344058]/50 p-4 rounded-lg border border-[#5E8789]/20">
            <div className="flex items-center gap-2 text-[#7AAAB5]">
              <Phone className="w-4 h-4" />
              <span className="text-sm">Remote Ready</span>
            </div>
          </div>
        </motion.div>

        {/* Social Media Icons */}
        <motion.div
          className="flex justify-center lg:justify-start space-x-4 mb-8"
          variants={itemVariants}
        >
          {[
            {
              icon: Linkedin,
              href: "https://www.linkedin.com/in/gian-carlo-pilla-83562922a",
              label: "LinkedIn",
            },
            {
              icon: Github,
              href: "https://github.com/Zyclone7",
              label: "GitHub",
            },
            { icon: Twitter, href: "#", label: "Twitter" },
            { icon: Instagram, href: "#", label: "Instagram" },
          ].map((social, index) => (
            <motion.a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 border-2 border-[#5E8789] rounded-full flex items-center justify-center text-[#5E8789] hover:bg-[#5E8789] hover:text-white transition-all duration-300 group"
              variants={socialVariants}
              whileHover="hover"
              whileTap={{ scale: 0.95 }}
              title={social.label}
            >
              <social.icon size={20} />
            </motion.a>
          ))}
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4"
          variants={itemVariants}
        >
          <Button
            className="bg-[#5E8789] hover:bg-[#7AAAB5] text-white px-8 py-3 text-lg rounded-full transition-all duration-300 flex items-center justify-center gap-2"
            onClick={() => scrollToSection("contact")}
          >
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Hire Me
            </motion.span>
          </Button>

          <Button
            variant="outline"
            className="border-2 border-[#E9DAD5] text-[#E9DAD5] hover:bg-[#E9DAD5] hover:text-[#1a1a1a] px-8 py-3 text-lg rounded-full transition-all duration-300 flex items-center justify-center gap-2 bg-transparent"
          >
            <Download className="w-4 h-4" />
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Download CV
            </motion.span>
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
