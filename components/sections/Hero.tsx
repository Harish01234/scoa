import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const highlights = [
    '100% Free Training',
    'Stipend on Completion',
    'SCOA Industry Certification',
    '150K+ Enrolled',
];

export default function Hero() {
    return (
        <section
            aria-label="Hero"
            className="relative min-h-screen overflow-hidden bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 pt-24"
        >
            {/* Dot grid */}
            <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.08]"
                style={{
                    backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)',
                    backgroundSize: '36px 36px',
                }}
            />

            {/* Glow blobs */}
            <div aria-hidden="true" className="absolute -top-32 right-0 h-[700px] w-[700px] rounded-full bg-accent-400/15 blur-[140px]" />
            <div aria-hidden="true" className="absolute -bottom-32 left-0 h-[500px] w-[500px] rounded-full bg-brand-400/15 blur-[100px]" />

            <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
                <div className="flex min-h-[calc(100vh-96px)] flex-col items-center justify-center gap-16 py-20 lg:flex-row lg:gap-24">

                    {/* ── Left: text ── */}
                    <div className="flex-1 text-center lg:text-left" style={{ animation: 'var(--animate-fade-up)' }}>

                        {/* Live badge */}
                        <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-accent-400/20 px-5 py-2 text-sm font-semibold text-accent-300 ring-1 ring-accent-400/30">
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-75" />
                                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent-400" />
                            </span>
                            Now Accepting Registrations
                        </div>

                        {/* Headline */}
                        <h1 className="text-5xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
                            Welcome to{' '}
                            <span className="block text-accent-400 mt-2">Flipkart SCOA</span>
                        </h1>

                        {/* Description */}
                        <p className="mx-auto mt-8 max-w-xl text-xl leading-relaxed text-blue-100/75 lg:mx-0">
                            The Supply Chain Operations Academy — empowering India&apos;s youth with
                            free, industry-recognised training in warehousing, delivery, and e-commerce logistics.
                        </p>

                        {/* Highlights */}
                        <ul className="mx-auto mt-10 grid max-w-md grid-cols-2 gap-3 lg:mx-0" aria-label="Key benefits">
                            {highlights.map((item) => (
                                <li key={item} className="flex items-center gap-2.5 text-sm text-blue-100/90">
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-400" aria-hidden="true" />
                                    {item}
                                </li>
                            ))}
                        </ul>

                        {/* CTAs */}
                        <div className="mx-auto mt-12 flex flex-wrap justify-center gap-4 lg:mx-0 lg:justify-start">
                            <Link href="/#registration" className="btn btn-accent">
                                Register for Free
                                <ArrowRight className="h-5 w-5" aria-hidden="true" />
                            </Link>
                            <Link href="/courses" className="btn btn-ghost-white">
                                Explore Programs
                            </Link>
                        </div>
                    </div>

                    {/* ── Right: visual card ── */}
                    <div className="flex-1 w-full max-w-lg" style={{ animation: 'var(--animate-fade-up)', animationDelay: '0.15s' }}>
                        <div className="relative overflow-hidden rounded-3xl bg-white/10 p-2 ring-1 ring-white/20 shadow-2xl">
                            <div className="relative h-80 w-full overflow-hidden rounded-2xl sm:h-[440px]">
                                <Image
                                    src="/diverse-warehouse-employee-analyzing-goods-logistics.jpg"
                                    alt="Workers organising inventory in a modern fulfilment warehouse"
                                    fill
                                    priority
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-brand-900/55 to-transparent" />
                            </div>
                        </div>

                        {/* Pill tags below image */}
                        <div className="mt-8 flex flex-wrap justify-center gap-3">
                            {['Powered by Flipkart', 'Since 2017', '30+ Cities'].map((tag) => (
                                <span
                                    key={tag}
                                    className="rounded-full bg-white/10 px-5 py-2 text-sm font-semibold text-white/80 ring-1 ring-white/20"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                </div>
            </div>

            {/* Wave bottom */}
            <div aria-hidden="true" className="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1440 64" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                    <path d="M0 64L1440 64L1440 0C1200 64 720 64 240 0L0 0L0 64Z" fill="white" />
                </svg>
            </div>
        </section>
    );
}
