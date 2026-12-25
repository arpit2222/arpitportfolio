"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    role: "Visiting Faculty Member",
    company: "Bower School",
    period: "Jul 2026 - Present",
    description: "Teaching entrepreneurship to classes 6–10 at Narayana schools in Delhi NCR."
  },
  {
    role: "Co-Founder",
    company: "Dehix",
    period: "Apr 2024 - Present",
    description: "Building a trust platform for hiring and professional profiles, where skills and past work can be verified. Stack includes React and Node.js."
  },
  {
    role: "Technical Consultant",
    company: "Tapovan AI",
    period: "Apr 2025 - Jul 2025",
    description: "Set up miners, worked across multiple subnets and helped plan new ones."
  },
  {
    role: "Technical Consultant",
    company: "SPLIT Chennai",
    period: "Feb 2024 - Dec 2024",
    description: "Worked on the frontend of an employment compatibility assessment system for a client in Sweden, mainly in React."
  },
  {
    role: "Frontend Developer",
    company: "Make My Energy",
    period: "Dec 2022 - May 2023",
    description: "Led the frontend of a lead-generation platform for an Australian solar startup, handling complex inputs for tax benefits and subsidies."
  },
  {
    role: "Technical Co-founder",
    company: "D Frame Foundation",
    period: "Jun 2022 - Apr 2024",
    description: "Built a Web3 data layer that let users share their data and earn from it. Stack included MongoDB."
  },
  {
    role: "Blockchain Developer",
    company: "Mahadev Blockchain Platform [mDev]",
    period: "Apr 2022 - Jul 2023",
    description: "Worked in Go on a layer 1 blockchain light enough for mobile devices, taking inspiration from Ethereum."
  }
];

export function ExperienceSection() {
  return (
    <section id="experience" className="py-32 bg-background border-t border-border relative">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        <div className="lg:col-span-4">
          <div className="sticky top-32">
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 break-words"
            >
              Timeline
            </motion.h2>
            <p className="text-muted-foreground text-lg max-w-sm">
              Building protocols, products and platforms since 2022.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="border-t border-border py-12 first:border-t-0 first:pt-0"
            >
              <div className="flex flex-col md:flex-row gap-6 md:gap-12">
                <div className="md:w-1/4">
                  <span className="font-mono text-primary uppercase tracking-widest text-sm bg-primary/10 px-3 py-1 border border-primary/20">
                    {exp.period}
                  </span>
                </div>
                <div className="md:w-3/4">
                  <h3 className="text-3xl md:text-4xl font-bold uppercase tracking-tight text-foreground mb-2">
                    {exp.role}
                  </h3>
                  <p className="text-xl text-muted-foreground font-medium mb-6">
                    {exp.company}
                  </p>
                  <p className="text-lg text-foreground/80 leading-relaxed font-light">
                    {exp.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
