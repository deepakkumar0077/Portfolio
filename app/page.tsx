"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Skills } from "@/components/skills"
import { Projects } from "@/components/projects"
import { Experience } from "@/components/experience"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

interface PortfolioData {
  personal: {
    name: string
    title: string
    tagline: string
    description: string
    email: string
    phone: string
    location: string
    avatar: string
    resume: string
    social: {
      github: string
      linkedin: string
      twitter: string
      website: string
    }
  }
  skills: {
    frontend: Array<{ name: string; level: number; icon: string }>
    backend: Array<{ name: string; level: number; icon: string }>
    tools: Array<{ name: string; level: number; icon: string }>
  }
  projects: Array<{
    id: number
    title: string
    description: string
    image: string
    technologies: string[]
    liveUrl: string
    githubUrl: string
    featured: boolean
    category: string
  }>
  experience: Array<{
    id: number
    company: string
    position: string
    duration: string
    location: string
    description: string
    achievements: string[]
    technologies: string[]
  }>
}

export default function Home() {
  const [data, setData] = useState<PortfolioData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const response = await axios.get("/data.json")
        setData(response.data)
      } catch (err) {
        setError("Failed to load portfolio data")
        console.error("Error fetching data:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading portfolio...</p>
        </div>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-destructive mb-4">{error || "Failed to load data"}</p>
          <button onClick={() => window.location.reload()} className="text-primary hover:underline">
            Try again
          </button>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen">
      <Header />
      <Hero data={data.personal} />
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-8">About Me</h2>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">{data.personal.description}</p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {/* When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or
              sharing my knowledge with the developer community. I believe in writing clean, maintainable code and
              creating user experiences that make a difference. */}

              An assiduous Full Stack developer skilled in team leadership, creativity, and designing skills, I am driven by a
              passion for innovation and a commitment to excellence. With a proven track record of delivering high-quality
              solutions, I am eager to leverage my acquired skills and training to contribute meaningfully to your company’s
              objectives. I am dedicated to fostering collaboration, nurturing talent, and driving projects forward to fruition
            </p>
          </div>
        </div>
      </section>
      <Skills data={data.skills} />
      {/* <Projects data={data.projects} /> */}
      {/* <Experience data={data.experience} /> */}
      <Contact data={data.personal} />
      <Footer data={data.personal} />
    </main>
  )
}
