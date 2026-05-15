"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Briefcase, Building2, GraduationCap, Users } from "lucide-react"

const experiences = [
  {
    id: 1,
    type: "internship",
    icon: Building2,
    title: "Graphic Design Intern",
    company: "Creative Studio",
    period: "Jan 2024 - Apr 2024",
    description: "Membuat desain visual untuk berbagai klien, termasuk logo, banner, dan materi promosi. Bekerja dalam tim untuk menghasilkan konten kreatif yang sesuai dengan kebutuhan klien.",
  },
  {
    id: 2,
    type: "freelance",
    icon: Briefcase,
    title: "Freelance Video Editor",
    company: "Self-employed",
    period: "2023 - Present",
    description: "Mengedit video untuk berbagai klien, termasuk content creator YouTube, UMKM, dan event organizer. Menghasilkan konten video berkualitas tinggi dengan deadline ketat.",
  },
  {
    id: 3,
    type: "school",
    icon: GraduationCap,
    title: "Lead Designer",
    company: "Yearbook Committee",
    period: "2023",
    description: "Memimpin tim desain untuk proyek buku tahunan sekolah. Bertanggung jawab atas layout, fotografi, dan koordinasi dengan tim untuk menghasilkan buku berkualitas.",
  },
  {
    id: 4,
    type: "organization",
    icon: Users,
    title: "Media Division",
    company: "OSIS / Student Council",
    period: "2022 - 2023",
    description: "Membuat konten visual untuk publikasi kegiatan sekolah. Mengelola media sosial dan dokumentasi berbagai event sekolah.",
  },
]

export function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          {/* Section Header */}
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
              Experience
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-4" />
            <p className="text-sm sm:text-base text-muted-foreground max-w-md mx-auto">
              Perjalanan pengalaman saya dalam dunia rekayasa perangkat lunak dan desain
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-px bg-border" />

            <div className="space-y-6 sm:space-y-8">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.3, delay: 0.1 + index * 0.1 }}
                  className="relative pl-12 sm:pl-16"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 sm:left-2 top-0">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center">
                      <exp.icon className="h-4 w-4 text-primary" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 sm:p-5 bg-card rounded-lg shadow-sm border border-border hover:shadow-md transition-shadow">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 mb-2">
                      <h3 className="font-semibold text-foreground text-sm sm:text-base">
                        {exp.title}
                      </h3>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-primary font-medium mb-2">
                      {exp.company}
                    </p>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
