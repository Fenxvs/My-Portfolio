"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const skills = [
    {
        category: "Languages",
        items: ["Python", "C#", "Python"],
    },
    {
        category: "Tools & Platforms",
        items: ["Docker", "Git", "Azure", "SQL Server", "Power BI", "Airflow", "Databricks"],
    },
    {
        category: "Libraries & Frameworks",
        items: ["Pandas", "Numpy", "PySpark", "Scikit-learn", "Kafka", "Spark"],
    },
    {
        category: "Databases",
        items: ["PostgreSQL", "SQL Server", "Snowflake"],
    },
];

export default function Skills() {
    return (
        <section id="skills" className="py-24">
            <div className="container px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Tech Stack & Tools</h2>
                    <p className="text-muted-foreground text-lg max-w-[600px] mx-auto">
                        The technologies I use to build data solutions and intelligent applications.
                    </p>
                </motion.div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill.category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="h-full border-none shadow-sm hover:shadow-md transition-shadow bg-background">
                                <CardHeader>
                                    <CardTitle className="text-xl font-bold font-serif text-primary">{skill.category}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-2">
                                        {skill.items.map((item) => (
                                            <li key={item} className="flex items-center text-muted-foreground">
                                                <span className="w-1.5 h-1.5 bg-primary/60 rounded-full mr-2" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
