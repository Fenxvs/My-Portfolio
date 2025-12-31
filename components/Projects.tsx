"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const projects = [
    {
        title: "ETL Pipeline for Telecom Call Detail Records (CDRs)",
        description: "Redesigned an ETL pipeline, improving data processing efficiency by 30% and reducing run times by 40%. Implemented automated data quality checks and robust error handling.",
        tags: ["SQL Server Integration Services (SSIS)", "SQL Server Management Studio (SSMS)", "SQL Server"],
        demoLink: "#",
        repoLink: "https://github.com/Fenxvs/ETL-Telecom-SSIS",
        image: "/projects/etl-pipeline.png",
    },
    {
        title: "Bing COVID-19 Data Analysis",
        description: "Processed the Bing COVID-19 dataset to evaluate daily updates on global infection, fatality, and recovery metrics.",
        tags: ["Azure Synapse Analytics", "Azure Data Lake Storage", "SQL"],
        demoLink: "#",
        repoLink: "https://github.com/Fenxvs/Azure_covid19_dataset",
        image: "/projects/covid-analysis.png",
    },
    {
        title: "Retail Data Engineering Pipeline",
        description: "Built an end-to-end retail data pipeline on Azure, streamlining data ingestion, transformation, and analytics delivery across Databricks and Power BI. Implemented the Bronze → Silver → Gold architecture to improve data organization, reliability, and downstream reporting.",
        tags: ["Azure Data Factory", "Azure Data Lake", "Databricks", "PySpark", "SQL", "Power BI"],
        demoLink: "#",
        repoLink: "https://github.com/MalekAnas6/retails-databricks-analysis",
        image: "/projects/retail-pipeline.png",
    },
];

export default function Projects() {
    return (
        <section id="projects" className="py-24 bg-secondary/30">
            <div className="container px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
                    <p className="text-muted-foreground text-lg">A selection of my recent work.</p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                        >
                            <Card className="h-full flex flex-col overflow-hidden border bg-card hover:shadow-lg transition-all duration-300">
                                <div className="h-48 bg-muted w-full relative">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover transition-transform duration-500 hover:scale-105"
                                    />
                                </div>
                                <CardHeader>
                                    <CardTitle className="font-serif text-xl">{project.title}</CardTitle>
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {project.tags.map((tag) => (
                                            <span key={tag} className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-md font-medium">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                    <CardDescription className="text-base">
                                        {project.description}
                                    </CardDescription>
                                </CardContent>
                                <CardFooter className="gap-2">
                                    <Button asChild variant="outline" size="sm" className="w-full">
                                        <Link href={project.demoLink} target="_blank">
                                            <ExternalLink className="mr-2 h-4 w-4" /> Demo
                                        </Link>
                                    </Button>
                                    <Button asChild variant="outline" size="sm" className="w-full">
                                        <Link href={project.repoLink} target="_blank">
                                            <Github className="mr-2 h-4 w-4" /> Code
                                        </Link>
                                    </Button>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
