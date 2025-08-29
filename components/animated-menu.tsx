"use client"

import { motion, useAnimation, AnimatePresence } from "framer-motion"
import { useState, useCallback, useEffect } from "react"
import { cn } from "@/lib/utils"
import { Mail, Twitter, Wand2, ArrowUp, ChevronDown, Menu } from "lucide-react"
import { useTheme } from "next-themes"
import { useIsMobile } from "@/hooks/use-mobile"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

interface AnimatedMenuProps {
  className?: string
  size?: number
  mdxFiles?: { id: string; title: string; fileName: string }[]
  currentMdxFile?: string
}

interface MobileNavbarProps {
  mdxFiles: { id: string; title: string; fileName: string }[]
  currentMdxFile: string
  onFileSelect: (fileId: string) => void
}

const lineVariants = {
  normal: {
    rotate: 0,
    y: 0,
    opacity: 1,
  },
  animate: (custom: number) => ({
    rotate: custom === 1 ? 45 : custom === 3 ? -45 : 0,
    y: custom === 1 ? 6 : custom === 3 ? -6 : 0,
    opacity: custom === 2 ? 0 : 1,
    transition: {
      type: "spring" as const,
      stiffness: 300,
      damping: 25,
    },
  }),
}

interface MenuItem {
  icon: React.ComponentType<{ size?: number; className?: string }>
  label: string
  action?: () => void
  component?: React.ReactNode
}

// Mobile Navbar Component
function MobileNavbar({ mdxFiles, currentMdxFile, onFileSelect }: MobileNavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [feedback, setFeedback] = useState("")
  const [overlayEnabled, setOverlayEnabled] = useState(false)
  const { setTheme, theme, resolvedTheme } = useTheme()
  const currentFile = mdxFiles.find(f => f.id === currentMdxFile)
  const currentTheme = theme === "system" ? resolvedTheme : theme

  const handleThemeToggle = () => {
    setTheme(currentTheme === "light" ? "dark" : "light")
  }

  const handleTwitterClick = () => {
    window.open('https://twitter.com/yourusername', '_blank')
  }

  const handleMagicWand = () => {
    console.log('Magic wand clicked - implement accent/font changes')
  }

  const handleFeedbackSubmit = () => {
    console.log('Feedback:', feedback)
    setFeedback("")
  }

  const toggleOverlay = () => {
    setOverlayEnabled(!overlayEnabled)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  
  return (
    <>
      {/* Overlay */}
      {overlayEnabled && (
        <div className="fixed inset-0 bg-black/20 dark:bg-black/40 z-30 pointer-events-none" />
      )}
      
      <div className="md:hidden flex mt-3 fixed top-4 right-4 z-50">
        <div className="justify-end items-center">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 rounded hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
          >
            <Menu size={24} className="text-neutral-700 dark:text-neutral-300" />
          </button>
          
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={isMenuOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="overflow-hidden bg-white dark:bg-neutral-800 shadow-lg absolute top-full right-0 w-64 rounded-b-xl border border-neutral-200 dark:border-neutral-700"
          >
            <nav className="flex flex-col p-4 space-y-4">
              {/* File Selection */}
              <div className="border-b border-neutral-200 dark:border-neutral-700 pb-4">
                <h3 className="text-sm font-semibold text-neutral-600 dark:text-neutral-400 mb-2">Current File</h3>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center justify-between w-full p-2 rounded border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors">
                      <span className="text-neutral-900 dark:text-neutral-100">{currentFile?.title || "Select File"}</span>
                      <ChevronDown size={16} />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-60">
                    {mdxFiles.map((file) => (
                      <DropdownMenuItem
                        key={file.id}
                        onClick={() => {
                          onFileSelect(file.id)
                          setIsMenuOpen(false)
                        }}
                        className={cn(
                          "cursor-pointer",
                          file.id === currentMdxFile && "bg-neutral-100 dark:bg-neutral-700"
                        )}
                      >
                        {file.title}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Menu Options */}
              <button
                onClick={() => {
                  handleThemeToggle()
                  setIsMenuOpen(false)
                }}
                className="flex items-center gap-3 text-lg font-medium text-neutral-900 dark:text-neutral-100 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors p-2 rounded hover:bg-neutral-50 dark:hover:bg-neutral-700"
              >
                <div className={cn(
                  "w-4 h-4 rounded-full transition-colors",
                  currentTheme === "light" ? "bg-black" : "bg-white"
                )} />
                Theme Toggle
              </button>

              <Popover>
                <PopoverTrigger asChild>
                  <button className="flex items-center gap-3 text-lg font-medium text-neutral-900 dark:text-neutral-100 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors p-2 rounded hover:bg-neutral-50 dark:hover:bg-neutral-700">
                    <Mail size={16} />
                    Feedback
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-80" side="left" align="center">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="feedback-mobile">Send Feedback</Label>
                      <Textarea
                        id="feedback-mobile"
                        placeholder="Share your thoughts, suggestions, or report issues..."
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        className="min-h-[100px]"
                      />
                    </div>
                    <Button onClick={handleFeedbackSubmit} className="w-full">
                      Send Feedback
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>

              <button
                onClick={() => {
                  handleTwitterClick()
                  setIsMenuOpen(false)
                }}
                className="flex items-center gap-3 text-lg font-medium text-neutral-900 dark:text-neutral-100 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors p-2 rounded hover:bg-neutral-50 dark:hover:bg-neutral-700"
              >
                <Twitter size={16} />
                Twitter
              </button>

              <button
                onClick={() => {
                  handleMagicWand()
                  setIsMenuOpen(false)
                }}
                className="flex items-center gap-3 text-lg font-medium text-neutral-900 dark:text-neutral-100 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors p-2 rounded hover:bg-neutral-50 dark:hover:bg-neutral-700"
              >
                <Wand2 size={16} />
                Magic Customization
              </button>

              <button
                onClick={() => {
                  toggleOverlay()
                  setIsMenuOpen(false)
                }}
                className="flex items-center gap-3 text-lg font-medium text-neutral-900 dark:text-neutral-100 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors p-2 rounded hover:bg-neutral-50 dark:hover:bg-neutral-700"
              >
                <div className={cn(
                  "w-4 h-4 border-2 transition-colors",
                  overlayEnabled 
                    ? "bg-neutral-600 dark:bg-neutral-300 border-neutral-600 dark:border-neutral-300" 
                    : "border-neutral-600 dark:border-neutral-300"
                )} />
                Toggle Overlay
              </button>

              <button
                onClick={() => {
                  scrollToTop()
                  setIsMenuOpen(false)
                }}
                className="flex items-center gap-3 text-lg font-medium text-neutral-900 dark:text-neutral-100 border border-neutral-300 dark:border-neutral-600 rounded-lg py-2 px-3 shadow-sm hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors bg-white dark:bg-neutral-800 w-full"
              >
                <ArrowUp size={16} />
                Back to Top
              </button>
            </nav>
          </motion.div>
        </div>
      </div>
    </>
  )
}

export function AnimatedMenu({ 
  className, 
  size = 20, 
  mdxFiles = [], 
  currentMdxFile = "" 
}: AnimatedMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [feedback, setFeedback] = useState("")
  const [overlayEnabled, setOverlayEnabled] = useState(false)
  const [isMenuCentered, setIsMenuCentered] = useState(false)
  const controls = useAnimation()
  const { setTheme, theme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const isMobile = useIsMobile()

  useEffect(() => {
    setMounted(true)
    
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 200)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const currentTheme = theme === "system" ? resolvedTheme : theme

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleThemeToggle = () => {
    setTheme(currentTheme === "light" ? "dark" : "light")
  }

  const handleTwitterClick = () => {
    window.open('https://twitter.com/yourusername', '_blank')
  }

  const handleMagicWand = () => {
    // TODO: Implement accent color/font changes
    console.log('Magic wand clicked - implement accent/font changes')
  }

  const handleFeedbackSubmit = () => {
    // TODO: Implement feedback submission
    console.log('Feedback:', feedback)
    setFeedback("")
  }

  const toggleOverlay = () => {
    setOverlayEnabled(!overlayEnabled)
  }

  const handleFileSelect = (fileId: string) => {
    // Scroll to the section
    const element = document.getElementById(fileId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const menuItems: MenuItem[] = [
    {
      icon: () => (
        <div 
          className={cn(
            "w-4 h-4 rounded-full transition-colors",
            currentTheme === "light" ? "bg-black" : "bg-white"
          )} 
        />
      ),
      label: "Theme Toggle",
      action: handleThemeToggle,
    },
    {
      icon: Mail,
      label: "Feedback",
      component: (
        <Popover>
          <PopoverTrigger asChild>
            <div>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors">
                    <Mail size={16} className="text-neutral-600 dark:text-neutral-300 hover:text-neutral-800 dark:hover:text-neutral-100 transition-colors" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="left">
                  <p>Send Feedback</p>
                </TooltipContent>
              </Tooltip>
            </div>
          </PopoverTrigger>
          <PopoverContent className="w-80" side="left" align="center">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="feedback">Send Feedback</Label>
                <Textarea
                  id="feedback"
                  placeholder="Share your thoughts, suggestions, or report issues..."
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  className="min-h-[100px]"
                />
              </div>
              <Button onClick={handleFeedbackSubmit} className="w-full">
                Send Feedback
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      ),
    },
    {
      icon: Twitter,
      label: "Twitter",
      action: handleTwitterClick,
    },
    {
      icon: Wand2,
      label: "Magic Customization",
      action: handleMagicWand,
    },
    {
      icon: () => (
        <div className={cn(
          "w-4 h-4 border-2 transition-colors",
          overlayEnabled 
            ? "bg-neutral-600 dark:bg-neutral-300 border-neutral-600 dark:border-neutral-300" 
            : "border-neutral-600 dark:border-neutral-300"
        )} />
      ),
      label: "Toggle Overlay",
      action: toggleOverlay,
    },
  ]

  // Add scroll to top item when scrolled
  if (showScrollTop) {
    menuItems.push({
      icon: ArrowUp,
      label: "Back to top",
      action: scrollToTop,
    })
  }

  const toggleMenu = useCallback(() => {
    if (isOpen) {
      controls.start("normal")
      setIsOpen(false)
      setIsMenuCentered(false)
    } else {
      controls.start("animate")
      setIsOpen(true)
      // Center the menu on desktop when opened
      if (!isMobile) {
        setIsMenuCentered(true)
      }
    }
  }, [isOpen, controls, isMobile])

  if (!mounted) {
    return (
      <div className="p-2 rounded-full w-10 h-10 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 animate-pulse" />
    )
  }

  // Return mobile navbar for mobile/tablet devices
  if (isMobile) {
    return <MobileNavbar mdxFiles={mdxFiles} currentMdxFile={currentMdxFile} onFileSelect={handleFileSelect} />
  }

  return (
    <TooltipProvider>
      {/* Overlay */}
      {overlayEnabled && (
        <div className="fixed inset-0 bg-black/20 dark:bg-black/40 z-30 pointer-events-none" />
      )}
      
      <div className={cn("relative", className)}>
        {/* Menu Container */}
        <motion.div
          layout
          className={cn(
            "bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 overflow-hidden relative",
            isOpen ? "shadow-lg dark:shadow-neutral-900/50" : "",
          )}
          style={{
            borderRadius: "50px",
          }}
          animate={{
            width: isOpen ? 50 : 40,
            height: isOpen ? 50 + menuItems.length * 36 + 8 : 40,
            y: isMenuCentered ? window.innerHeight / 2 - (50 + menuItems.length * 36 + 8) / 2 - 100 : 0, // Only vertical centering
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 25,
            duration: 0.4,
          }}
        >
          {/* Menu Button */}
          <button
            onClick={toggleMenu}
            className={cn(
              "absolute top-0 left-1/2 transform -translate-x-1/2 z-10 w-10 h-10 flex items-center justify-center hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors",
              isOpen && "mt-1" // Add margin top when open to fix visual issue
            )}
            style={{ borderRadius: "50px" }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={size}
              height={size}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-neutral-700 dark:text-neutral-300"
            >
              {/* Top line - becomes top part of X */}
              <motion.line
                x1="4"
                y1="6"
                x2="20"
                y2="6"
                variants={lineVariants}
                animate={controls}
                custom={1}
                style={{ transformOrigin: "12px 12px" }}
              />
              {/* Middle line - disappears */}
              <motion.line x1="4" y1="12" x2="20" y2="12" variants={lineVariants} animate={controls} custom={2} />
              {/* Bottom line - becomes bottom part of X */}
              <motion.line
                x1="4"
                y1="18"
                x2="20"
                y2="18"
                variants={lineVariants}
                animate={controls}
                custom={3}
                style={{ transformOrigin: "12px 12px" }}
              />
            </svg>
          </button>

          {/* Menu Items */}
          <AnimatePresence mode="wait">
            {isOpen && (
              <motion.div
                key="menu-items"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.2, duration: 0.2 }}
                className="flex flex-col items-center space-y-1 pt-12 pb-2"
              >
                {menuItems.map((item, index) => (
                  <motion.div
                    key={`${item.label}-${index}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{
                      delay: 0.2 + index * 0.03,
                      duration: 0.15,
                    }}
                  >
                    {item.component ? (
                      item.component
                    ) : (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            onClick={item.action}
                            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
                          >
                            <item.icon
                              size={16}
                              className="text-neutral-600 dark:text-neutral-300 hover:text-neutral-800 dark:hover:text-neutral-100 transition-colors"
                            />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent side="left">
                          <p>{item.label}</p>
                        </TooltipContent>
                      </Tooltip>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </TooltipProvider>
  )
}
