"use client";

import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function Projects() {
    return (
        <section className="relative w-full bg-[#121212] py-32 px-6 md:px-12 lg:px-24">
            <div className="max-w-7xl mx-auto">
                <div className="mb-20">
                    <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
                        Selected Works
                    </h2>
                    <div className="w-24 h-1 bg-white/20" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                    {PORTFOLIO_DATA.projects.map((project, idx) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.7, delay: idx * 0.1, ease: "easeOut" }}
                            className="group relative cursor-pointer"
                        >
                            {/* Glassmorphism Card */}
                            <div className="relative h-[28rem] w-full rounded-2xl overflow-hidden bg-white/[0.03] border border-white/[0.05] backdrop-blur-sm transition-all duration-500 group-hover:bg-white/[0.08] group-hover:border-white/[0.15]">

                                {/* Subtle Hover Glow */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/0 to-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                {/* Content Container */}
                                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-3 block">
                                            {project.category}
                                        </span>
                                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                                            {project.title}
                                        </h3>
                                        <p className="text-zinc-400 text-sm md:text-base leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                            {project.description}
                                        </p>
                                        <div className="mt-6 flex flex-wrap gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                                            {project.tools.map((tool) => (
                                                <span key={tool} className="text-xs text-zinc-300 bg-white/10 px-3 py-1 rounded-full border border-white/10">
                                                    {tool}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
