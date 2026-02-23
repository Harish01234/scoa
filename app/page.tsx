"use client"

import React from "react"
import ThemeToggle from "@/components/theme/ThemeToggle"

export default function Homepage() {
  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-300">
      
      {/* Top Right Toggle */}
      <div className="absolute top-6 right-6">
        <ThemeToggle />
      </div>

      {/* Center Content */}
      <section className="flex min-h-screen flex-col items-center justify-center px-6">
        
        <div className="bg-card border border-border rounded-2xl shadow-xl p-10 max-w-xl w-full text-center space-y-6">
          
          <h1 className="text-4xl font-bold tracking-tight">
            Welcome to Our Platform
          </h1>

          <p className="text-muted text-lg">
            Build scalable, production-ready applications with
            a clean architecture and powerful theme system.
          </p>

          <div className="flex justify-center gap-4 pt-4">
            <button className="bg-primary text-white px-6 py-3 rounded-xl font-medium hover:opacity-90 transition">
              Get Started
            </button>

            <button className="border border-border px-6 py-3 rounded-xl font-medium hover:bg-background transition">
              Learn More
            </button>
          </div>

        </div>

      </section>
    </main>
  )
}