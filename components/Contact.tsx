"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

export default function Contact() {
    return (
        <section id="contact" className="py-24">
            <div className="container px-4 md:px-6">
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Get in Touch</h2>
                        <p className="text-muted-foreground text-lg mb-8">
                            I&apos;m currently open to new opportunities and collaborations.
                            Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
                        </p>

                        <div className="flex gap-4">
                            <Button asChild variant="outline" size="icon" className="rounded-full h-12 w-12">
                                <Link href="https://github.com/Fenxvs" aria-label="GitHub">
                                    <Github className="h-5 w-5" />
                                </Link>
                            </Button>
                            <Button asChild variant="outline" size="icon" className="rounded-full h-12 w-12">
                                <Link href="https://www.linkedin.com/in/alaa-m-abdelmawla/" aria-label="LinkedIn">
                                    <Linkedin className="h-5 w-5" />
                                </Link>
                            </Button>
                            <Button asChild variant="outline" size="icon" className="rounded-full h-12 w-12">
                                <Link href="mailto:alaamabdelmawla@gmail.com" aria-label="Email">
                                    <Mail className="h-5 w-5" />
                                </Link>
                            </Button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-card p-8 rounded-xl border shadow-sm"
                    >
                        <form className="space-y-6">
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium">Name</label>
                                    <Input id="name" placeholder="Your name" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium">Email</label>
                                    <Input id="email" type="email" placeholder="Your email" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium">Message</label>
                                <Textarea id="message" placeholder="How can I help you?" className="min-h-[150px]" />
                            </div>
                            <Button type="submit" className="w-full">
                                Send Message
                            </Button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
