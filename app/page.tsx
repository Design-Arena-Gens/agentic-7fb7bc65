"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowDownRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Highlights />
      <Projects />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40 dark:opacity-20" />
      <div className="container mx-auto grid min-h-[70vh] grid-cols-1 items-center gap-10 px-6 py-24 md:grid-cols-2">
        <div>
          <div className="mb-6 flex items-center gap-3">
            <span className="badge">Full?Stack Developer</span>
            <span className="badge">Open?Source</span>
            <span className="badge">UI/UX</span>
          </div>
          <motion.h1
            className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Building delightful web experiences
            <span className="block bg-gradient-to-r from-brand-600 to-fuchsia-500 bg-clip-text text-transparent">end?to?end.</span>
          </motion.h1>
          <p className="mt-6 max-w-xl text-neutral-600 dark:text-neutral-300">
            I craft scalable backends, polished frontends, and smooth user journeys. Here?s a selection of my work and what I?m exploring.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#projects" className="button-primary">View Projects <ArrowDownRight className="h-4 w-4" /></a>
            <Socials />
          </div>
        </div>
        <div className="relative">
          <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-brand-500/20 blur-2xl" />
          <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-fuchsia-500/20 blur-2xl" />
          <div className="card relative">
            <Image src="/portrait.jpg" alt="Developer portrait" width={800} height={800} className="h-auto w-full rounded-xl object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Socials() {
  return (
    <div className="flex items-center gap-3">
      <Link href="https://github.com/" aria-label="GitHub" className="nav-link">
        <Github className="h-5 w-5" />
      </Link>
      <Link href="https://www.linkedin.com/" aria-label="LinkedIn" className="nav-link">
        <Linkedin className="h-5 w-5" />
      </Link>
      <Link href="mailto:hello@example.com" aria-label="Email" className="nav-link">
        <Mail className="h-5 w-5" />
      </Link>
    </div>
  );
}

function Highlights() {
  const items = [
    { label: "Years Experience", value: "6+" },
    { label: "Shipped Projects", value: "40+" },
    { label: "Open?Source", value: "Top 1%" },
    { label: "Clients Helped", value: "25+" },
  ];
  return (
    <section className="container px-6 py-10">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {items.map((it) => (
          <div key={it.label} className="card text-center">
            <div className="text-3xl font-semibold tracking-tight md:text-4xl">{it.value}</div>
            <div className="mt-1 text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">{it.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const projects = [
    {
      title: "Realtime Collaboration Suite",
      desc: "Next.js, WebSockets, CRDTs, and serverless APIs for multi?user editing.",
      href: "#",
      tags: ["Next.js", "tRPC", "WebSockets", "Postgres"],
      img: "/project-1.jpg",
    },
    {
      title: "Headless Commerce Platform",
      desc: "Modular storefront with edge rendering and Stripe billing.",
      href: "#",
      tags: ["Next.js", "Stripe", "Edge", "Tailwind"],
      img: "/project-2.jpg",
    },
    {
      title: "Analytics Dashboards",
      desc: "Fast timeseries analytics with click?house and reactive UI.",
      href: "#",
      tags: ["React", "ClickHouse", "E2E"],
      img: "/project-3.jpg",
    },
  ];
  return (
    <section id="projects" className="container px-6 py-20">
      <div className="mb-10 flex items-end justify-between gap-6">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Featured Projects</h2>
          <p className="mt-2 max-w-xl text-neutral-600 dark:text-neutral-300">A selection of projects that showcase product thinking and technical depth.</p>
        </div>
        <Link href="#" className="nav-link inline-flex items-center gap-2">View All <ExternalLink className="h-4 w-4" /></Link>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {projects.map((p) => (
          <a key={p.title} href={p.href} className="card group overflow-hidden">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image src={p.img} alt={p.title} fill className="object-cover transition duration-300 group-hover:scale-105" />
            </div>
            <div className="mt-4">
              <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">{p.desc}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="badge">{t}</span>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function About() {
  const skills = [
    "TypeScript", "Next.js", "React", "Node.js", "Postgres", "Prisma", "tRPC", "Tailwind", "AWS", "Vercel"
  ];
  return (
    <section id="about" className="container px-6 pb-20">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">About</h2>
          <p className="mt-4 text-neutral-600 dark:text-neutral-300">
            I bring a product?driven mindset to full?stack engineering: clear architecture, delightful interfaces, and measurable outcomes. I work across the stack?from schema design and APIs to accessible, animated UIs.
          </p>
          <p className="mt-4 text-neutral-600 dark:text-neutral-300">
            Recently focused on edge rendering, realtime systems, and robust design systems.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold tracking-tight">Skills</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {skills.map((s) => (
              <span key={s} className="badge">{s}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="container px-6 pb-24">
      <div className="card">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h3 className="text-xl font-semibold tracking-tight">Let?s build something great</h3>
            <p className="mt-2 max-w-xl text-neutral-600 dark:text-neutral-300">Available for freelance, full?time, and advisory engagements.</p>
          </div>
          <a href="mailto:hello@example.com" className="button-primary">Contact Me <Mail className="h-4 w-4" /></a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-neutral-200 py-8 dark:border-neutral-800">
      <div className="container px-6 text-sm text-neutral-500 dark:text-neutral-400">
        ? {new Date().getFullYear()} Your Name. All rights reserved.
      </div>
    </footer>
  );
}
