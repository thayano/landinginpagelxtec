"use client";

import { CenteredHero } from '@/features/landing/CenteredHero';
import { motion } from 'framer-motion';

export default function HeroService() {
    return (
        <>
            <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black pt-16">
                <div className="absolute inset-0 overflow-hidden">
                    <svg className="absolute size-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <linearGradient id="grad1" x1="1" y1="0" x2="0" y2="0">
                                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
                                <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.5" />
                                <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                            </linearGradient>
                            <linearGradient id="grad2" x1="1" y1="0" x2="0" y2="0">
                                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0" />
                                <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.5" />
                                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
                            </linearGradient>
                        </defs>
                        <motion.path
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{
                                duration: 2,
                                ease: 'easeInOut',
                                repeat: Number.POSITIVE_INFINITY,
                                repeatType: 'loop',
                                repeatDelay: 1,
                            }}
                            d="M 100 100 Q 300 0 500 100 T 900 100"
                            fill="none"
                            stroke="url(#grad1)"
                            strokeWidth="1"
                        />
                        <motion.path
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{
                                duration: 2,
                                ease: 'easeInOut',
                                repeat: Number.POSITIVE_INFINITY,
                                repeatType: 'loop',
                                repeatDelay: 1,
                                delay: 0.5,
                            }}
                            d="M 0 200 Q 200 100 400 200 T 800 200"
                            fill="none"
                            stroke="url(#grad2)"
                            strokeWidth="1"
                        />
                        <motion.path
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{
                                duration: 2,
                                ease: 'easeInOut',
                                repeat: Number.POSITIVE_INFINITY,
                                repeatType: 'loop',
                                repeatDelay: 1,
                                delay: 1,
                            }}
                            d="M 100 600 Q 300 500 500 600 T 900 600"
                            fill="none"
                            stroke="url(#grad1)"
                            strokeWidth="1"
                        />
                    </svg>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                        className="absolute inset-0"
                    >
                        {[...Array(3)].map((_, i) => (
                            <motion.div
                                key={i}
                                initial={{ x: '100%', opacity: 0 }}
                                animate={{
                                    x: '-100%',
                                    opacity: [0, 0.7, 0.7, 0],
                                }}
                                transition={{
                                    duration: 2.5,
                                    delay: i * 0.2,
                                    repeat: Number.POSITIVE_INFINITY,
                                    repeatType: 'loop',
                                    ease: 'linear',
                                }}
                                className="absolute right-0"
                                style={{
                                    top: `${15 + i * 10}%`,
                                    height: '1px',
                                    width: '100%',
                                    background: `linear-gradient(90deg, transparent, ${i % 2 === 0 ? '#22d3ee' : '#8b5cf6'}60, transparent)`,
                                }}
                            />
                        ))}
                    </motion.div>
                </div>

                <div className="absolute inset-0 z-[1]">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 2 }}
                        className="absolute -left-1/4 top-1/4 size-96 rounded-full bg-cyan-500/30 blur-3xl"
                    />
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 2, delay: 0.5 }}
                        className="absolute -right-1/4 top-1/2 size-96 rounded-full bg-violet-500/30 blur-3xl"
                    />
                </div>

                <CenteredHero
                    title={<h1 className="text-4xl font-bold tracking-tighter text-white sm:text-5xl md:text-6xl lg:text-7xl">
                        Tecnologia sob medida para transformar desafios em soluções.
                    </h1>}
                    description="Na Lxtec, acreditamos que cada empresa tem desafios únicos e merece soluções personalizadas. Somos especialistas em desenvolver, implementar e administrar tecnologias que impulsionam eficiência, promovem crescimento sustentável e simplificam processos."
                    buttons={(
                        <div className="flex flex-col justify-center gap-4 space-x-4 lg:flex-row">
                        </div>
                    )}
                >
                </CenteredHero>
            </section>
        </>
    );
}