"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
    return (
        <section id="about" className="py-24 bg-secondary/30">
            <div className="container px-4 md:px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">About Me</h2>
                        <div className="space-y-4 text-lg text-muted-foreground">
                            <p>
                                I am a passionate Data Engineer and AI/ML Enthusiast with a strong foundation in building data pipelines and developing efficient ETL workflows.
                            </p>
                            <p>
                                With a deep love for data manipulation and organizing, I help transform raw data into actionable insights. My journey involves working with large datasets, optimizing SQL queries, and exploring the latest developments in Artificial Intelligence.
                            </p>
                            <p>
                                When I&apos;m not wrangling data, I am likely exploring new technologies or When I'm not wrangling data, I am likely diving into the latest AI research or upskilling with new data frameworks.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative aspect-square md:aspect-auto md:h-[500px] w-full bg-muted rounded-2xl overflow-hidden flex items-center justify-center group"
                    >
                        <Image
                            src="/projects/Myself.png"
                            alt="Alaa"
                            fill
                            className="object-contain transition-transform duration-500 group-hover:scale-105"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
