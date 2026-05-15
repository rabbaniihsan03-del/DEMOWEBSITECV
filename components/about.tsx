"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Briefcase, Palette, Video, Sparkles } from "lucide-react"

const stats = [
  { value: "20+", label: "Projects web" },
  { value: "8+", label: "Software" },
  { value: "3+", label: "Years Learning" },
]

const highlights = [
  {
    icon: Palette,
    title: "UI/UX DESIGN",
    description: "Merancang interface yang intuitif dan user-friendly untuk aplikasi dan website",
  },
  {
    icon: Video,
    title: "DEVELOPER WEBSITE",
    description: "mengolah berbagai website",
  },
  {
    icon: Sparkles,
    title: "paham berbagai bahasa program",
    description: "siap untuk bersaing",
  },
  {
    icon: Briefcase,
    title: "UI/UX Design",
    description: "Merancang interface yang intuitif dan user-friendly untuk aplikasi dan website.",
  },
]

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          {/* Section Header */}
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
              About Me
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-12 md:mb-16">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-4"
            >
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Saya adalah lulusan rekayasa perangkat lunak dengan passion yang kuat dalam dunia pengembangan web
                Memiliki keahlian dalam menggunakan bahasa pemrogaman yang dibutuhkan jaman modern
                seperti tsx dll.
              </p>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Dengan pengalaman dalam berbagai proyek rpl, saya mampu menghasilkan 
                karya yang tidak hanya estetis tetapi juga efektif dalam menyampaikan pesan. 
                Saya percaya bahwa website yang baik adalah yang bisa berkomunikasi dengan 
                audiensnya secara visual.
              </p>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Saya terus mengembangkan skill dan mengikuti perkembangan trend website terkini 
                untuk memberikan hasil kerja terbaik. Tertarik untuk berkolaborasi dalam proyek 
                kreatif yang menantang.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap justify-center lg:justify-end items-center gap-6 sm:gap-8"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                  className="text-center p-4 sm:p-6 bg-card rounded-lg shadow-sm border border-border"
                >
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Highlights Grid */}
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
            {highlights.map((highlight, index) => (
              <motion.div
                key={highlight.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                className="flex gap-4 p-4 sm:p-5 bg-card rounded-lg shadow-sm border border-border hover:shadow-md transition-shadow"
              >
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <highlight.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1 text-sm sm:text-base">
                    {highlight.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {highlight.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
