"use client"

import React from "react"
import ThemeToggle from "@/components/theme/ThemeToggle"

export default function Homepage() {
  return (
    <div className="bg-background">
      <ThemeToggle />
      <h1 className="text-3xl text-foreground">Homepage</h1>
    </div>
  )
}