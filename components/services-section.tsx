"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Code,
  Smartphone,
  Globe,
  Laptop,
  Server,
  Palette,
  Brain,
  Mail,
  Blocks,
  Database,
  Shield,
  Cloud,
} from "lucide-react";
import Link from "next/link";

const services = [
  {
    title: "E-Governance Service",
    description:
      "Empowering governments through digital transformation. We develop secure, transparent, and efficient e-governance solutions.",
    icon: Shield,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Mobile App Development",
    description:
      "Reach your customers anytime with user-friendly Android and iOS apps. Native and cross-platform solutions.",
    icon: Smartphone,
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Custom Web Platform Development",
    description:
      "We build secure, scalable, and high-performance software solutions tailored to your business needs.",
    icon: Globe,
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "Website Design & Development",
    description:
      "Our expert team designs and develops modern, responsive, and SEO-friendly websites that drive results.",
    icon: Laptop,
    color: "from-orange-500 to-red-500",
  },
  {
    title: "AI / Machine Learning",
    description:
      "Leverage the power of artificial intelligence and machine learning to automate and optimize your business processes.",
    icon: Brain,
    color: "from-indigo-500 to-purple-500",
  },
  {
    title: "Blockchain Solutions",
    description:
      "Build trust and transparency with blockchain technology. Smart contracts, DeFi, and enterprise blockchain solutions.",
    icon: Blocks,
    color: "from-yellow-500 to-orange-500",
  },
  {
    title: "Cloud Computing",
    description:
      "Migrate to the cloud with confidence. AWS, Azure, and Google Cloud solutions for scalability and reliability.",
    icon: Cloud,
    color: "from-cyan-500 to-blue-500",
  },
  {
    title: "IoT Solutions",
    description:
      "Connect your devices and unlock new possibilities with Internet of Things technology and smart solutions.",
    icon: Database,
    color: "from-pink-500 to-rose-500",
  },
  {
    title: "Server and Hosting Services",
    description:
      "Reliable, secure, and high-performance server hosting solutions managed by experts.",
    icon: Server,
    color: "from-teal-500 to-green-500",
  },
  {
    title: "UI/UX & Branding",
    description:
      "We craft elegant, intuitive designs that elevate your digital identity and enhance user experience.",
    icon: Palette,
    color: "from-violet-500 to-purple-500",
  },
  {
    title: "SMS / Email Service",
    description:
      "Reach your audience effectively with reliable SMS and email solutions for marketing and notifications.",
    icon: Mail,
    color: "from-blue-500 to-indigo-500",
  },
  {
    title: "Service Process Consultancy",
    description:
      "Optimize your operations with expert process consultancy. We design efficient workflows for your success.",
    icon: Code,
    color: "from-red-500 to-pink-500",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-32 bg-white dark:bg-zinc-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Our Services
          </h2>
          <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
            We offer sustainable services for your business growth
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Card className="h-full hover:shadow-2xl transition-all duration-300 group border-2 hover:border-transparent overflow-hidden relative">
                  {/* Gradient Border Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg p-[2px] -z-10">
                    <div className={`w-full h-full bg-gradient-to-r ${service.color} rounded-lg`}></div>
                  </div>
                  
                  <CardHeader>
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className={`w-14 h-14 rounded-xl bg-gradient-to-r ${service.color} flex items-center justify-center mb-4 shadow-lg`}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </motion.div>
                    <CardTitle className="text-xl font-bold group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text group-hover:text-transparent transition-all">
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base mb-4">
                      {service.description}
                    </CardDescription>
                    <Link href="#contact">
                      <Button
                        variant="ghost"
                        className="group/btn p-0 h-auto font-semibold text-blue-600 hover:text-purple-600"
                      >
                        Learn More
                        <motion.span
                          className="inline-block ml-1"
                          whileHover={{ x: 5 }}
                        >
                          →
                        </motion.span>
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* View All Services Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Button
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            View All Services
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

