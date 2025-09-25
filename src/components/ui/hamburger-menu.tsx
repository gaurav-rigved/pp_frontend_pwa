import React from "react"
import { cn } from "@/lib/utils"

interface HamburgerMenuProps {
  isOpen: boolean
  onClick: () => void
  className?: string
}

export function HamburgerMenu({ isOpen, onClick, className }: HamburgerMenuProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col justify-center items-center w-6 h-6 space-y-1 cursor-pointer",
        className
      )}
      aria-label="Toggle menu"
    >
      <span
        className={cn(
          "block w-5 h-0.5 bg-current transition-all duration-300 ease-in-out",
          isOpen && "rotate-45 translate-y-1.5"
        )}
      />
      <span
        className={cn(
          "block w-5 h-0.5 bg-current transition-all duration-300 ease-in-out",
          isOpen && "opacity-0"
        )}
      />
      <span
        className={cn(
          "block w-5 h-0.5 bg-current transition-all duration-300 ease-in-out",
          isOpen && "-rotate-45 -translate-y-1.5"
        )}
      />
    </button>
  )
}
