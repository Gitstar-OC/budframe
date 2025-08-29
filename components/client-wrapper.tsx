"use client"

import type React from "react"

import { useEffect, useState } from "react"

export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="relative min-h-screen flex flex-col items-center justify-start bg-light-bg overflow-hidden font-raleway">
        <div className="flex flex-col items-center mt-[96px]">
          <h1 className="text-black font-caveat text-[56px] font-normal leading-normal text-center">BudFrame!</h1>
          <p className="text-black font-raleway text-[24px] font-normal leading-normal text-center mt-4">
            Build ur docs framework
          </p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
