"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useInView } from "framer-motion"
import { X, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const categories = ["All", "Design", "Video Editing", "UI Design", "Social Media"]

const projects = [
  {
    id: 1,
    title: "Brand Identity Design",
    category: "Design",
    description: "Complete brand identity package including logo, color palette, and brand guidelines for a startup company.",
    image: "/portfolio/design-1.jpg",
  },
  {
    id: 2,
    title: "Product Video Ad",
    category: "Video Editing",
    description: "30-second promotional video for product launch with motion graphics and professional color grading.",
    image: "/portfolio/video-1.jpg",
  },
  {
    id: 3,
    title: "Mobile App UI",
    category: "UI Design",
    description: "Clean and intuitive mobile app interface design for a food delivery application.",
    image: "/portfolio/ui-1.jpg",
  },
  {
    id: 4,
    title: "Instagram Campaign",
    category: "Social Media",
    description: "Visual content series for Instagram marketing campaign with cohesive aesthetic.",
    image: "/portfolio/social-1.jpg",
  },
  {
    id: 5,
    title: "Event Poster Design",
    category: "Design",
    description: "Eye-catching event poster design with bold typography and vibrant colors.",
    image: "/portfolio/design-2.jpg",
  },
  {
    id: 6,
    title: "Corporate Video",
    category: "Video Editing",
    description: "Professional company profile video with interviews and B-roll footage.",
    image: "/portfolio/video-2.jpg",
  },
]

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory)

  return (
    <section id="portfolio" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          {/* Section Header */}
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
              Portfolio
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-4" />
            <p className="text-sm sm:text-base text-muted-foreground max-w-md mx-auto">
              Koleksi karya terbaik saya dalam berbagai kategori website dan design
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-8 md:mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-all ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-muted-foreground hover:text-foreground border border-border hover:border-primary/50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <motion.div 
            layout
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  onClick={() => setSelectedProject(project)}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-muted border border-border">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <h3 className="font-semibold text-background text-sm sm:text-base mb-1">
                        {project.title}
                      </h3>
                      <span className="text-xs text-background/80">
                        {project.category}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-card rounded-lg shadow-xl overflow-hidden"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-background/80 hover:bg-background rounded-full transition-colors"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
              
              <div className="relative aspect-video">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  className="object-cover"
                />
              </div>
              
              <div className="p-4 sm:p-6">
                <span className="inline-block px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded mb-2">
                  {selectedProject.category}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {selectedProject.description}
                </p>
                <Button variant="outline" size="sm" className="gap-2">
                  <ExternalLink className="h-4 w-4" />
                  View Project
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
