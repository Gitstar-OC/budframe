"use client"

import { useState, useEffect, useCallback } from "react"
import { cn } from "@/lib/utils"

interface DocNavigatorProps {
  sections: { id: string; title: string }[]
}

export default function DocNavigator({ sections }: DocNavigatorProps) {
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [showDialog, setShowDialog] = useState(false)

  const handleScroll = useCallback(() => {
    let currentActive: string | null = null
    for (const section of sections) {
      const element = document.getElementById(section.id)
      if (element) {
        const rect = element.getBoundingClientRect()
        if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
          currentActive = section.id
          break
        }
      }
    }
    setActiveSection(currentActive)
  }, [sections])

  useEffect(() => {
    window.addEventListener("scroll", handleScroll)
    handleScroll()
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [handleScroll])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" })
    }
  }

  return (
    <div className="hidden lg:block fixed left-4 top-1/2 -translate-y-1/2 z-50">
      {/* Dialog - positioned to slide in from the left side of the screen */}
      <div
        className={cn(
          "absolute right-full mr-4 top-1/2 -translate-y-1/2 w-64 p-4 bg-background border rounded-lg shadow-lg transition-all duration-300 ease-out z-50",
          showDialog 
            ? "opacity-100 translate-x-0 pointer-events-auto" 
            : "opacity-0 -translate-x-8 pointer-events-none",
        )}
        onMouseEnter={() => setShowDialog(true)}
        onMouseLeave={() => setShowDialog(false)}
      >
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-foreground mb-3">Navigation</h3>
          {sections.map((section) => (
            <div
              key={section.id}
              className={cn(
                "cursor-pointer transition-all duration-200 text-sm py-2 px-3 rounded-md",
                activeSection === section.id
                  ? "text-primary bg-accent font-medium border-l-2 border-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent/50",
              )}
              onClick={() => scrollToSection(section.id)}
            >
              {section.title}
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Dashes */}
      <div
        className="flex flex-col items-center space-y-2 cursor-pointer"
        onMouseEnter={() => setShowDialog(true)}
        onMouseLeave={() => setShowDialog(false)}
      >
        {sections.map((section) => (
          <div
            key={section.id}
            className={cn(
              "w-3 h-1 rounded-sm transition-all duration-200 hover:scale-110",
              activeSection === section.id
                ? "bg-primary shadow-md"
                : "bg-muted-foreground/30 hover:bg-muted-foreground/60",
            )}
            onClick={() => scrollToSection(section.id)}
          />
        ))}
      </div>
    </div>
  )
}
