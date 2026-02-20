"use client";

import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function About() {
    return (
        <section className="relative w-full bg-[#121212] py-24 px-6 md:px-12 lg:px-24 border-t border-white/[0.05]">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

                {/* Education & Achievements Column */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex flex-col gap-16"
                >
                    {/* Education */}
                    <div>
                        <h2 className="text-3xl md:text-5xl font-black text-white mb-8">
                            Education
                        </h2>
                        <div className="flex flex-col gap-8">
                            {PORTFOLIO_DATA.education.map((edu, idx) => (
                                <div key={idx} className="relative pl-6 border-l border-white/20">
                                    <span className="absolute -left-[5px] top-2 w-2 h-2 rounded-full bg-white" />
                                    <h3 className="text-xl font-bold text-white mb-1">{edu.degree}</h3>
                                    <h4 className="text-lg text-zinc-400 mb-2">{edu.institution}</h4>
                                    <div className="flex justify-between items-center text-sm text-zinc-500 mb-2">
                                        <span>{edu.duration}</span>
                                    </div>
                                    {edu.details && (
                                        <p className="text-sm text-zinc-400 leading-relaxed">
                                            {edu.details}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Achievements */}
                    <div>
                        <h2 className="text-3xl md:text-5xl font-black text-white mb-8">
                            Achievements
                        </h2>
                        <ul className="flex flex-col gap-4">
                            {PORTFOLIO_DATA.achievements.map((achievement, idx) => (
                                <li key={idx} className="text-zinc-400 flex items-start gap-4">
                                    <span className="text-white opacity-50 block mt-1">▹</span>
                                    <span className="leading-relaxed">{achievement}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </motion.div>

                {/* Skills Column */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                >
                    <h2 className="text-3xl md:text-5xl font-black text-white mb-8">
                        Technical Arsenal
                    </h2>
                    <div className="flex flex-col gap-8">

                        {/* Languages */}
                        <div>
                            <h3 className="text-lg font-mono text-zinc-500 uppercase tracking-widest mb-4">Languages</h3>
                            <div className="flex flex-wrap gap-3">
                                {PORTFOLIO_DATA.skills.languages.map(skill => (
                                    <span key={skill} className="px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 text-zinc-300 text-sm hover:bg-white/10 transition-colors">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Core CS & Architecture */}
                        <div>
                            <h3 className="text-lg font-mono text-zinc-500 uppercase tracking-widest mb-4">Core CS & Architecture</h3>
                            <div className="flex flex-wrap gap-3">
                                {PORTFOLIO_DATA.skills.core.map(skill => (
                                    <span key={skill} className="px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 text-zinc-300 text-sm hover:bg-white/10 transition-colors">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Frontend & Backend */}
                        <div>
                            <h3 className="text-lg font-mono text-zinc-500 uppercase tracking-widest mb-4">Full Stack Development</h3>
                            <div className="flex flex-wrap gap-3">
                                {[...PORTFOLIO_DATA.skills.frontend, ...PORTFOLIO_DATA.skills.backend].map(skill => (
                                    <span key={skill} className="px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 text-zinc-300 text-sm hover:bg-white/10 transition-colors">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Exploration & Tools */}
                        <div>
                            <h3 className="text-lg font-mono text-zinc-500 uppercase tracking-widest mb-4">Exploration & Tools</h3>
                            <div className="flex flex-wrap gap-3">
                                {[...PORTFOLIO_DATA.skills.exploration, ...PORTFOLIO_DATA.skills.tools].map(skill => (
                                    <span key={skill} className="px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 text-zinc-300 text-sm hover:bg-white/10 transition-colors">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                    </div>
                </motion.div>

            </div>
        </section>
    );
}
