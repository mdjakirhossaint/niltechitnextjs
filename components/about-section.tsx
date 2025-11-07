"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Users, Target, Zap, CheckCircle2 } from "lucide-react";

const stats = [
  { icon: Award, label: "Years Experience", value: "3+", color: "from-blue-500 to-cyan-500" },
  { icon: Users, label: "Team Members", value: "10+", color: "from-purple-500 to-pink-500" },
  { icon: Target, label: "Projects Completed", value: "50+", color: "from-green-500 to-emerald-500" },
  { icon: Zap, label: "Client Satisfaction", value: "4.5/5", color: "from-orange-500 to-red-500" },
];

const values = [
  {
    title: "Innovation First",
    description: "We embrace cutting-edge technologies to deliver solutions that keep you ahead of the curve.",
  },
  {
    title: "Client-Centric",
    description: "Your success is our success. We build lasting partnerships through exceptional service.",
  },
  {
    title: "Quality Assured",
    description: "Every line of code, every design element is crafted with precision and tested rigorously.",
  },
  {
    title: "Agile Delivery",
    description: "We adapt quickly to changes and deliver iteratively for faster time-to-market.",
  },
];

const achievements = [
  // "Certified by BASIS (Bangladesh Association of Software and Information Services)",
  // "Served 160M+ end users monthly across various platforms",
  // "Handle 923M+ secure payments per month",
  // "Trusted by government, international organizations, and private sector",
  // "Presence in 6+ countries worldwide",
  // "Rated 4.5/5 on Clutch for custom software development",
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32 bg-white dark:bg-zinc-950 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            About Nil Tech IT
          </h2>
          <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
            Meet with our 10+ talents, dedicated to transforming businesses through innovative technology
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="border-2 hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r ${stat.color} flex items-center justify-center`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm text-zinc-600 dark:text-zinc-400">
                      {stat.label}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Company Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto mb-20"
        >
          <Card className="border-2">
            <CardContent className="p-8 md:p-12">
              <h3 className="text-2xl md:text-3xl font-bold mb-6 text-center">
                Who We Are
              </h3>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                Nil Tech IT is a leading software development company specializing in innovative digital solutions. 
                With over 3+ years of experience, we've built a reputation for delivering high-quality, scalable, 
                and secure software that transforms businesses.
              </p>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Our team of 10+ talented professionals works with government agencies, international organizations, 
                and private enterprises to create impactful digital solutions. From e-governance platforms to 
                mobile applications, we bring expertise, passion, and innovation to every project.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Core Values */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold text-center mb-12"
          >
            Our Core Values
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border-2 hover:border-blue-600 transition-all duration-300">
                  <CardContent className="p-6">
                    <h4 className="text-xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {value.title}
                    </h4>
                    <p className="text-zinc-600 dark:text-zinc-400">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

