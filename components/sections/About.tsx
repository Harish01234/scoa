'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'


export default function About() {
    const ref = useRef<HTMLElement>(null)
    const [shown, setShown] = useState(false)

    useEffect(() => {
        const el = ref.current
        if (!el) return

        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShown(true)
                    io.disconnect()
                }
            },
            { threshold: 0.06 }
        )

        io.observe(el)
        return () => io.disconnect()
    }, [])

    return (
        <section
            id="about"
            ref={ref}
            className={`transition-all duration-700 ${shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
        >
            <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-10">

                <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">

                    {/* Image column */}
                    <div className="relative order-2 lg:order-1">
                        <div className="overflow-hidden rounded-3xl shadow-2xl">
                            <Image
                                src="/portrait-professional-working-from-home-night.jpg"
                                alt="Professionals collaborating on supply chain strategy"
                                width={640}
                                height={500}
                                className="w-full object-cover"
                                loading="lazy"
                            />
                        </div>

                        {/* Floating badge — years */}
                        <div className="absolute -bottom-6 right-6 rounded-2xl bg-brand-800 px-7 py-5 text-white shadow-xl">
                            <p className="text-4xl font-extrabold text-accent-400">7+</p>
                            <p className="mt-0.5 text-sm font-medium text-blue-200">Years Running</p>
                        </div>

                        {/* Floating badge — certification */}
                        <div className="absolute -left-5 top-8 rounded-2xl bg-white px-5 py-3.5 shadow-xl ring-1 ring-slate-100">
                            <p className="text-xs font-semibold text-slate-400">Govt. Accredited</p>
                            <p className="mt-0.5 text-base font-bold text-brand-800">SCOA Certified ✓</p>
                        </div>
                    </div>

                    {/* Text column */}
                    <div className="order-1 lg:order-2 max-w-xl">

                        {/* Chip */}
                        <div className="chip text-3xl bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-200">
                            <span aria-hidden="true">🎯</span> About SCOA
                        </div>

                        {/* Heading */}
                        <h2 className="section-heading mt-4">
                            Bridging the Skills Gap
                            <br />
                            <span className="text-brand-700 dark:text-brand-400">
                                in Supply Chain
                            </span>
                        </h2>

                        {/* Primary paragraph */}
                        <p className="section-sub mt-6">
                            SCOA was created by industry professionals with a decade of logistics experience,
                            who saw an urgent need to spread supply chain skills beyond India&apos;s metro cities.
                        </p>

                        {/* Secondary paragraph */}
                        <p className="mt-6 text-[1.0625rem] leading-relaxed text-slate-500 dark:text-slate-400">
                            Our blended online and offline programs give rural and urban youth the knowledge
                            to become financially independent — without disrupting their daily life or budget.
                        </p>

                        {/* CTA */}
                        <div className="mt-10">
                            <Link href="/about" className="btn btn-primary">
                                Learn More
                                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                        </div>

                    </div>

                </div>

            </div>
        </section>
    )
}