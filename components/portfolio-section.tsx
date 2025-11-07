"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExternalLink } from "lucide-react";
import Image from "next/image";

const projects = {
  government: [
    {
      title: "National Portal Framework",
      description: "Comprehensive digital platform for government services nationwide",
      category: "E-Governance",
      year: "2024",
      tags: ["Portal", "Cloud", "Security"],
      image: "/api/placeholder/600/400",
    },
    {
      title: "Digital Land Record Management System",
      description: "Blockchain-based land registry and management solution",
      category: "E-Governance",
      year: "2024",
      tags: ["Blockchain", "GIS", "Database"],
      image: "/api/placeholder/600/400",
    },
    {
      title: "Integrated Digital Business Solution (eKsheba Uddokta)",
      description: "One-stop platform for digital business services and licensing",
      category: "E-Governance",
      year: "2023",
      tags: ["Portal", "Payment", "Admin Dashboard"],
      image: "/api/placeholder/600/400",
    },
  ],
  international: [
    {
      title: "Help Desk Solution",
      description: "Enterprise-grade ticketing and support management system",
      category: "SaaS",
      year: "2024",
      tags: ["Support", "AI", "Analytics"],
      image: "/api/placeholder/600/400",
    },
    {
      title: "Rangeet Platform",
      description: "Social impact platform connecting communities",
      category: "Social Platform",
      year: "2023",
      tags: ["Social", "Mobile", "Web"],
      image: "/api/placeholder/600/400",
    },
    {
      title: "Shaqo-abuur",
      description: "Job marketplace and skills development platform",
      category: "Employment",
      year: "2023",
      tags: ["Marketplace", "LMS", "Mobile"],
      image: "/api/placeholder/600/400",
    },
  ],
  private: [
    {
      title: "ISEC Platform",
      description: "Skills and employment platform for Cox's Bazar",
      category: "Education & Employment",
      year: "2024",
      tags: ["LMS", "Job Board", "Assessment"],
      image: "/api/placeholder/600/400",
    },
    {
      title: "Future Nation LMS",
      description: "Modern learning management system with AI features",
      category: "Education",
      year: "2023",
      tags: ["LMS", "AI", "Analytics"],
      image: "/api/placeholder/600/400",
    },
    {
      title: "Nise3: Skill Development Platform",
      description: "Comprehensive skill development and certification platform",
      category: "Education",
      year: "2023",
      tags: ["Skills", "Certification", "Training"],
      image: "/api/placeholder/600/400",
    },
  ],
  apps: [
    {
      title: "Suzuki Mobile App",
      description: "Customer service and parts ordering app for Suzuki Bangladesh",
      category: "Mobile App",
      year: "2024",
      tags: ["Android", "iOS", "E-commerce"],
      image: "/api/placeholder/600/400",
    },
    {
      title: "Teletalk Customer Portal",
      description: "Mobile recharge and bill payment solution",
      category: "Mobile App",
      year: "2023",
      tags: ["Payment", "Mobile", "Telecom"],
      image: "/api/placeholder/600/400",
    },
    {
      title: "Banglalink Business App",
      description: "B2B telecom services management application",
      category: "Mobile App",
      year: "2023",
      tags: ["B2B", "Telecom", "Dashboard"],
      image: "/api/placeholder/600/400",
    },
  ],
};

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="py-20 md:py-32 bg-zinc-50 dark:bg-zinc-900">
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
            Our Portfolio
          </h2>
          <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
            Explore our recent projects and see how we've helped businesses transform digitally
          </p>
        </motion.div>

        {/* Tabs for Project Categories */}
        <Tabs defaultValue="government" className="w-full">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 mb-12">
            <TabsTrigger value="government">Government</TabsTrigger>
            <TabsTrigger value="international">International</TabsTrigger>
            <TabsTrigger value="private">Private</TabsTrigger>
            <TabsTrigger value="apps">Apps</TabsTrigger>
          </TabsList>

          {Object.entries(projects).map(([category, categoryProjects]) => (
            <TabsContent key={category} value={category}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {categoryProjects.map((project, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="h-full overflow-hidden hover:shadow-2xl transition-all duration-300 group">
                      {/* Project Image */}
                      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100 dark:from-zinc-800 dark:to-zinc-700">
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.3 }}
                          className="w-full h-full flex items-center justify-center"
                        >
                          <div className="text-6xl">🚀</div>
                        </motion.div>
                        <div className="absolute top-3 right-3">
                          <Badge variant="secondary" className="bg-white/90 dark:bg-zinc-900/90">
                            {project.year}
                          </Badge>
                        </div>
                      </div>

                      <CardContent className="p-6">
                        <div className="mb-2">
                          <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                            {project.category}
                          </Badge>
                        </div>
                        <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.tags.map((tag, tagIndex) => (
                            <Badge key={tagIndex} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <Button variant="ghost" className="group/btn p-0 h-auto font-semibold text-blue-600">
                          View Project
                          <ExternalLink className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Button
            size="lg"
            variant="outline"
            className="border-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            View All Projects
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

