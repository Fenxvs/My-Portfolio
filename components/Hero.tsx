"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center pt-16">
            <div className="container px-4 md:px-6 flex flex-col items-center text-center space-y-8">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-primary"
                >
                    Hi, I&apos;m Alaa Mahmoud.
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-xl md:text-2xl text-muted-foreground max-w-[800px] leading-relaxed"
                >
                    Here is where Data organizing and manipulation begins (and a bit AI/ML).
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex flex-col sm:flex-row gap-4 pt-4"
                >
                    <Button asChild size="lg" className="rounded-full text-lg h-12 px-8">
                        <Link href="#projects">
                            View Projects <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="rounded-full text-lg h-12 px-8">
                        <Link href="#contact">Contact Me</Link>
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
