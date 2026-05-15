"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { GraduationCap, Award, BookOpen } from "lucide-react"

const education = [
  {
    id: 1,
    type: "formal",
    icon: GraduationCap,
    title: "SMK Multimedia",
    institution: "SMK Negeri 1",
    period: "2021 - 2024",
    description: "Jurusan Multimedia dengan fokus pada desain grafis, animasi, videografi, dan web design.",
  },
]

const certifications = [
  {
    id: 1,
    title: "Adobe Certified Professional",
    issuer: "Adobe",
    year: "2024",
  },
  {
    id: 2,
    title: "UI/UX Design Fundamentals",
    issuer: "Google",
    year: "2023",
  },
  {
    id: 3,
    title: "Video Editing Masterclass",
    issuer: "Udemy",
    year: "2023",
  },
]

const courses = [
  "Digital Marketing Basics",
  "Motion Graphics with After Effects",
  "Photography Fundamentals",
  "Social Media Content Strategy",
]

export function Education() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="education" className="py-16 md:py-24 bg-muted/30">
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
              Education
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-4" />
            <p className="text-sm sm:text-base text-muted-foreground max-w-md mx-auto">
              Pendidikan formal dan pelatihan yang telah saya tempuh
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8">
            {/* Formal Education */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-4"
            >
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-primary" />
                Pendidikan Formal
              </h3>
              
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="p-4 sm:p-5 bg-card rounded-lg shadow-sm border border-border"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <edu.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground text-sm sm:text-base">
                        {edu.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-primary font-medium">
                        {edu.institution}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {edu.period}
                      </p>
                      <p className="text-xs sm:text-sm text-muted-foreground mt-2 leading-relaxed">
                        {edu.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Certifications */}
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2 pt-4">
                <Award className="h-5 w-5 text-primary" />
                Sertifikasi
              </h3>
              
              <div className="space-y-3">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={cert.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                    className="p-3 sm:p-4 bg-card rounded-lg shadow-sm border border-border hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <h4 className="font-medium text-foreground text-sm truncate">
                          {cert.title}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          {cert.issuer}
                        </p>
                      </div>
                      <span className="flex-shrink-0 px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded">
                        {cert.year}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Courses */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2 mb-4">
                <BookOpen className="h-5 w-5 text-primary" />
                Pelatihan & Course
              </h3>
              
              <div className="p-4 sm:p-5 bg-card rounded-lg shadow-sm border border-border">
                <ul className="space-y-3">
                  {courses.map((course, index) => (
                    <motion.li
                      key={course}
                      initial={{ opacity: 0, x: 10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                      className="flex items-center gap-3 text-sm text-muted-foreground"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      <span>{course}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Additional Info Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="mt-6 p-4 sm:p-5 bg-primary/5 rounded-lg border border-primary/20"
              >
                <h4 className="font-semibold text-foreground text-sm mb-2">
                  Terus Belajar
                </h4>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Saya selalu berusaha untuk terus mengembangkan skill dan 
                  mengikuti perkembangan terbaru dalam dunia desain dan multimedia.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
