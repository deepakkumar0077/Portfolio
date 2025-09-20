"use client"

import { useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

interface Skill {
  name: string
  level: number
  icon: string
}

interface SkillsData {
  frontend: Skill[]
  backend: Skill[]
  tools: Skill[]
}

interface SkillsProps {
  data: SkillsData
}

export function Skills({ data }: SkillsProps) {
  useEffect(() => {
    // Animate skill cards
    gsap.fromTo(
      ".skill-card",
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#skills",
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      },
    )

    // Animate progress bars
    gsap.fromTo(
      ".skill-progress",
      { width: "0%" },
      {
        width: (i, target) => target.getAttribute("data-level") + "%",
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#skills",
          start: "top 70%",
          end: "bottom 30%",
          toggleActions: "play none none reverse",
        },
      },
    )
  }, [])

  const skillCategories = [
    { title: "Frontend", skills: data.frontend, color: "from-blue-500 to-cyan-500" },
    { title: "Backend", skills: data.backend, color: "from-green-500 to-emerald-500" },
    { title: "Tools & Others", skills: data.tools, color: "from-purple-500 to-pink-500" },
  ]

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">Skills & Technologies</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Here are the technologies and tools I work with to bring ideas to life
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <Card key={category.title} className="skill-card">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-center">{category.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-lg">{skill.icon}</span>
                        <span className="font-medium text-foreground">{skill.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className={`skill-progress h-2 rounded-full bg-gradient-to-r ${category.color}`}
                        data-level={skill.level}
                        style={{ width: "0%" }}
                      ></div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
