"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

const navItems = [
  { label: "Start Here", href: "#hero" },
  { label: "Mini-Game", href: "#mini-game" },
  { label: "What is Jazz Dance", href: "#what-is-jazz" },
  { label: "My New POV", href: "#my-pov" },
  { label: "CS Bridge", href: "#cs-bridge" },
  { label: "Learning Objectives", href: "#learning-objectives" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Sources", href: "#sources" },
]

export function StickyNav() {
  const [activeSection, setActiveSection] = useState("hero")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      {
        // Use a centered viewport slice so the active item matches what you're reading
        rootMargin: "-40% 0px -40% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    )

    navItems.forEach((item) => {
      const element = document.querySelector(item.href)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <nav className="sticky top-1 z-40 mt-4 mx-4">
      <div className="bg-background/80 backdrop-blur-lg border border-border rounded-lg shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between gap-2 py-3 overflow-x-auto">
            {navItems.map((item) => (
              <Button
                key={item.href}
                variant={activeSection === item.href.slice(1) ? "default" : "ghost"}
                size="sm"
                onClick={() => scrollToSection(item.href)}
                className="whitespace-nowrap text-xs"
              >
                {item.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}
