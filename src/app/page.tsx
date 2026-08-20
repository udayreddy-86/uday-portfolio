"use client";

import Image from "next/image";
import { useState } from "react";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

import {
  Mail,
  ArrowUpRight,
  ArrowDownToLine,
 
} from "lucide-react";
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main className="portfolio-background min-h-screen text-white">
      {/* Navbar */}
      <nav className="relative z-50 mx-auto max-w-6xl px-6 py-6">
  <div className="flex items-center justify-between">
    {/* Logo */}
    <a href="#" className="text-2xl font-bold tracking-tight">
      UDAY<span className="text-blue-500">.</span>
    </a>

   {/* Desktop Navigation */}
<div className="hidden items-center gap-7 text-sm text-gray-400 md:flex">
  <a href="#about" className="transition hover:text-white">
    About
  </a>

  <a href="#skills" className="transition hover:text-white">
    Skills
  </a>

  <a href="#strengths" className="transition hover:text-white">
    Strengths
  </a>
   <a href="#education" className="transition hover:text-white">
    Education
  </a>

  <a href="#projects" className="transition hover:text-white">
    Projects
  </a>

 
  <a href="#certifications" className="transition hover:text-white">
  Certifications
</a>

  <a href="#contact" className="transition hover:text-white">
    Contact
  </a>
</div>

    {/* Desktop Contact */}
    <a
      href="#contact"
      className="hidden rounded-full border border-gray-700 px-5 py-2 text-sm transition hover:bg-white hover:text-black md:block"
    >
      Let&apos;s Talk
    </a>

    {/* Mobile Menu Button */}
    <button
      onClick={() => setMenuOpen(!menuOpen)}
      className="rounded-lg border border-gray-800 p-2 text-gray-300 md:hidden"
      aria-label="Toggle navigation menu"
    >
      {menuOpen ? "✕" : "☰"}
    </button>
  </div>

 {/* Mobile Navigation */}
{menuOpen && (
  <div className="mt-4 rounded-2xl border border-gray-800 bg-black/95 p-5 backdrop-blur-md md:hidden">
    <div className="flex flex-col gap-5 text-sm text-gray-400">

      <a
        href="#about"
        onClick={() => setMenuOpen(false)}
        className="transition hover:text-white"
      >
        About
      </a>

      <a
        href="#skills"
        onClick={() => setMenuOpen(false)}
        className="transition hover:text-white"
      >
        Skills
      </a>

      <a
        href="#strengths"
        onClick={() => setMenuOpen(false)}
        className="transition hover:text-white"
      >
        Strengths
      </a>

      <a
        href="#projects"
        onClick={() => setMenuOpen(false)}
        className="transition hover:text-white"
      >
        Projects
      </a>

      <a
        href="#education"
        onClick={() => setMenuOpen(false)}
        className="transition hover:text-white"
      >
        Education
      </a>

      <a
        href="#certifications"
        onClick={() => setMenuOpen(false)}
        className="transition hover:text-white"
      >
        Certifications
      </a>

      <a
        href="#contact"
        onClick={() => setMenuOpen(false)}
        className="transition hover:text-white"
      >
        Contact
      </a>

    </div>
  </div>
)}
</nav>
{/* Hero */}
<section className="relative mx-auto flex min-h-[calc(100vh-100px)] max-w-6xl items-center px-6 py-16">
  <div className="grid w-full items-center gap-12 md:grid-cols-[1.2fr_0.8fr]">

    {/* Left Content */}
    <div className="animate-[fadeInUp_0.8s_ease-out_both]">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gray-800 bg-gray-950 px-4 py-2 text-sm text-gray-400">
              <span className="h-2 w-2 rounded-full bg-green-400"></span>
              Available for opportunities
            </div>

            <p className="mb-4 text-lg text-gray-400">
              Hello, I&apos;m
            </p>

            <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl md:text-7xl">
              Nalimela
              <br />
              <span className="text-gray-400">Uday Reddy</span>
            </h1>

            <h2 className="mt-6 text-xl font-medium leading-8 text-gray-300 sm:text-3xl">
  Software Developer{" "}
  <span className="text-gray-600">|</span>{" "}
  <span className="whitespace-nowrap">AI Enthusiast</span>
</h2>

            <p className="mt-5 max-w-2xl text-base leading-7 text-gray-500 sm:mt-6 sm:text-lg sm:leading-8">
              Electronics & Communication Engineering graduate passionate
              about software development, artificial intelligence, and
              building practical technology solutions.
            </p>

            {/* Buttons */}
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-full bg-white px-7 py-3 font-medium text-black transition hover:bg-gray-200"
              >
                View Projects
              </a>

            <a
  href="/resume.pdf"
  className="rounded-full border border-gray-700 px-7 py-3 font-medium transition hover:bg-white hover:text-black"
>
  <span className="inline-flex items-center gap-2">
    Download Resume
    <ArrowDownToLine size={16} />
  </span>
</a>
            </div>

            {/* Social Links */}
            <div className="mt-10 flex items-center gap-4">
                <a
                  href="https://github.com/udayreddy-86"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="group rounded-full border border-gray-800 p-3 text-gray-500 transition duration-300 hover:-translate-y-1 hover:border-gray-600 hover:text-white"
                >
                  <FaGithub size={19} />
                </a>

                <a
                  href="https://www.linkedin.com/in/uday-reddy86/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="group rounded-full border border-gray-800 p-3 text-gray-500 transition duration-300 hover:-translate-y-1 hover:border-gray-600 hover:text-white"
                >
                  <FaLinkedinIn size={19} />
                </a>

                <a
                  href="mailto:YOUR_EMAIL_HERE"
                  aria-label="Email"
                  className="group rounded-full border border-gray-800 p-3 text-gray-500 transition duration-300 hover:-translate-y-1 hover:border-gray-600 hover:text-white"
                >
                  <Mail size={19} />
                </a>

                <a
                  href="https://leetcode.com/u/Uday_Reddy86/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode"
                  className="group rounded-full border border-gray-800 px-3 py-2.5 text-xs font-semibold text-gray-500 transition duration-300 hover:-translate-y-1 hover:border-gray-600 hover:text-white"
                >
                 <SiLeetcode size={19} />
                </a>
              </div>
              </div>
             

          {/* Profile Image */}
          <div className="flex justify-center md:justify-end">
            <div className="relative">
              
              {/* Background glow */}
              <div className="absolute -inset-6 rounded-full bg-white/5 blur-3xl"></div>

              {/* Image container */}
              <div className="relative overflow-hidden rounded-[2rem] border border-gray-800 bg-gray-950 animate-[fadeInUp_1s_ease-out_0.2s_both]">
                <Image
                  src="/pic.png"
                  alt="Nalimela Uday Reddy"
                  width={500}
                  height={500}
                  priority
                  className="h-[380px] w-[380px] object-cover object-top grayscale-[15%] transition duration-500 hover:scale-105"
                />
              </div>

              {/* Small badge */}
              <div className="absolute -bottom-5 -left-5 rounded-2xl border border-gray-800 bg-black px-5 py-3 shadow-xl">
                <p className="text-xs text-gray-500">Focus</p>
                <p className="font-medium">Software & AI</p>
              </div>
            </div>
          </div>
        </div>
      </section>
            {/* About */}
      <section
        id="about"
        className="border-t border-gray-900 bg-black px-6 py-28"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-14">
            <p className="mb-3 text-sm uppercase tracking-[0.25em] text-gray-500">
              About Me
            </p>

            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Building with curiosity.
            </h2>
          </div>

          <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-lg leading-8 text-gray-400">
                I am an Electronics & Communication Engineering graduate with
                a strong interest in software development, artificial
                intelligence, and modern web technologies.
              </p>

              <p className="mt-6 text-lg leading-8 text-gray-500">
                I enjoy transforming ideas into practical applications and
                continuously improving my skills through projects, coding
                practice, and hands-on learning.
              </p>

              <p className="mt-6 text-lg leading-8 text-gray-500">
                My goal is to begin my career in the IT industry as a software
                developer and contribute to meaningful technology solutions
                while continuing to grow as an engineer.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-gray-800 bg-gray-950 p-6">
                <p className="text-3xl font-bold">8.18</p>
                <p className="mt-2 text-sm text-gray-500">B.Tech CGPA</p>
              </div>

              <div className="rounded-2xl border border-gray-800 bg-gray-950 p-6">
                <p className="text-3xl font-bold">2025</p>
                <p className="mt-2 text-sm text-gray-500">Graduate</p>
              </div>

              <div className="rounded-2xl border border-gray-800 bg-gray-950 p-6">
                <p className="text-3xl font-bold">AI</p>
                <p className="mt-2 text-sm text-gray-500">Focus Area</p>
              </div>

              <div className="rounded-2xl border border-gray-800 bg-gray-950 p-6">
                <p className="text-3xl font-bold">ECE</p>
                <p className="mt-2 text-sm text-gray-500">Engineering</p>
              </div>
            </div>
          </div>
        </div>
      </section>
           {/* Skills */}
<section
  id="skills"
  className="relative overflow-hidden border-t border-gray-900 bg-black px-6 py-28"
>
  {/* Background glow */}
  <div className="pointer-events-none absolute inset-0">
    <div className="absolute left-[-10%] top-[15%] h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
    <div className="absolute right-[-10%] bottom-[10%] h-72 w-72 rounded-full bg-violet-500/10 blur-[120px]" />
  </div>

  <div className="relative mx-auto max-w-6xl">

    {/* Section heading */}
    <div className="mb-14 max-w-3xl">
      <p className="mb-3 text-sm uppercase tracking-[0.25em] text-blue-400">
        Technical Skills
      </p>

      <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Tools I use to build.
      </h2>

      <p className="mt-5 text-lg leading-8 text-gray-500">
        A combination of programming, software development, artificial
        intelligence, cloud technologies, databases, and embedded systems.
      </p>
    </div>

    {/* Skills Grid */}
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

      {/* Programming */}
      <div className="group animate-[fadeInUp_0.7s_ease-out_0.1s_both] rounded-3xl border border-gray-800 bg-gray-950/80 p-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/40 hover:bg-gray-900/80">
        <div className="flex items-center justify-between">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-800 bg-black text-lg transition group-hover:border-blue-500/40">
            &lt;/&gt;
          </span>

          <span className="text-xs text-gray-700">
            01
          </span>
        </div>

        <h3 className="mt-6 text-xl font-semibold">
          Programming
        </h3>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          Core programming languages and problem-solving fundamentals.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {[
            "Python",
            "Java",
            "C",
            "C++",
            "C#",
            "JavaScript",
          ].map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-gray-800 px-3 py-1.5 text-sm text-gray-400 transition group-hover:border-gray-700 group-hover:text-gray-300"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Web Development */}
      <div className="group animate-[fadeInUp_0.7s_ease-out_0.2s_both] rounded-3xl border border-gray-800 bg-gray-950/80 p-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/40 hover:bg-gray-900/80">
        <div className="flex items-center justify-between">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-800 bg-black text-lg">
            ◈
          </span>

          <span className="text-xs text-gray-700">
            02
          </span>
        </div>

        <h3 className="mt-6 text-xl font-semibold">
          Web Development
        </h3>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          Building responsive and modern web applications.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {[
            "HTML5",
            "CSS3",
            "JavaScript",
            "Bootstrap",
            "Node.js",
            "React",
          ].map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-gray-800 px-3 py-1.5 text-sm text-gray-400 transition group-hover:border-gray-700 group-hover:text-gray-300"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Databases */}
      <div className="group animate-[fadeInUp_0.7s_ease-out_0.3s_both] rounded-3xl border border-gray-800 bg-gray-950/80 p-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-violet-500/40 hover:bg-gray-900/80">
        <div className="flex items-center justify-between">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-800 bg-black text-lg">
            ◫
          </span>

          <span className="text-xs text-gray-700">
            03
          </span>
        </div>

        <h3 className="mt-6 text-xl font-semibold">
          Databases
        </h3>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          Working with relational and NoSQL data storage systems.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {[
            "SQL",
            "MySQL",
            "PostgreSQL",
            "MongoDB",
          ].map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-gray-800 px-3 py-1.5 text-sm text-gray-400 transition group-hover:border-gray-700 group-hover:text-gray-300"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* AI & Machine Learning */}
      <div className="group animate-[fadeInUp_0.7s_ease-out_0.4s_both] rounded-3xl border border-gray-800 bg-gray-950/80 p-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-violet-500/40 hover:bg-gray-900/80">
        <div className="flex items-center justify-between">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-800 bg-black text-lg">
            ✦
          </span>

          <span className="text-xs text-gray-700">
            04
          </span>
        </div>

        <h3 className="mt-6 text-xl font-semibold">
          AI & Machine Learning
        </h3>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          Computer vision and machine learning technologies.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {[
            "TensorFlow",
            "PyTorch",
            "Keras",
            "OpenCV",
            "YOLO",
            "DeepSORT",
          ].map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-gray-800 px-3 py-1.5 text-sm text-gray-400 transition group-hover:border-gray-700 group-hover:text-gray-300"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Cloud & Tools */}
      <div className="group animate-[fadeInUp_0.7s_ease-out_0.5s_both] rounded-3xl border border-gray-800 bg-gray-950/80 p-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/40 hover:bg-gray-900/80">
        <div className="flex items-center justify-between">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-800 bg-black text-lg">
            ☁
          </span>

          <span className="text-xs text-gray-700">
            05
          </span>
        </div>

        <h3 className="mt-6 text-xl font-semibold">
          Cloud & Tools
        </h3>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          Development tools, cloud platforms, and collaboration workflows.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {[
            "AWS",
            "Azure",
            "GCP",
            "Git",
            "GitHub",
            "Docker",
          ].map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-gray-800 px-3 py-1.5 text-sm text-gray-400 transition group-hover:border-gray-700 group-hover:text-gray-300"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Embedded & IoT */}
      <div className="group animate-[fadeInUp_0.7s_ease-out_0.6s_both] rounded-3xl border border-gray-800 bg-gray-950/80 p-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-violet-500/40 hover:bg-gray-900/80">
        <div className="flex items-center justify-between">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-800 bg-black text-lg">
            ⚙
          </span>

          <span className="text-xs text-gray-700">
            06
          </span>
        </div>

        <h3 className="mt-6 text-xl font-semibold">
          Embedded & IoT
        </h3>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          Hardware-focused development, IoT, and embedded technologies.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {[
            "ESP32",
            "Arduino",
            "IoT",
            "Sensors",
            "Embedded Systems",
            "VLSI Basics",
          ].map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-gray-800 px-3 py-1.5 text-sm text-gray-400 transition group-hover:border-gray-700 group-hover:text-gray-300"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

    </div>
  </div>
</section>
{/* Professional Strengths */}
<section
  id="strengths"
  className="relative overflow-hidden border-t border-gray-900 bg-black px-6 py-28"
>
  {/* Background glow */}
  <div className="pointer-events-none absolute inset-0">
    <div className="absolute left-[-10%] top-[20%] h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
    <div className="absolute right-[-10%] bottom-[10%] h-72 w-72 rounded-full bg-violet-500/10 blur-[120px]" />
  </div>

  <div className="relative mx-auto max-w-6xl">

    {/* Heading */}
    <div className="mb-14 max-w-3xl">
      <p className="mb-3 text-sm uppercase tracking-[0.25em] text-blue-400">
        Professional Strengths
      </p>

      <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
        How I approach my work.
      </h2>

      <p className="mt-5 text-lg leading-8 text-gray-500">
        Beyond technical skills, I focus on learning continuously,
        solving problems logically, and building practical solutions.
      </p>
    </div>

    {/* Strength Cards */}
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

      {/* Problem Solving */}
      <div className="group rounded-3xl border border-gray-800 bg-gray-950/80 p-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/5">
        <p className="text-sm text-gray-600">
          01
        </p>

        <h3 className="mt-5 text-xl font-semibold">
          Problem Solving
        </h3>

        <p className="mt-4 leading-7 text-gray-500">
          I enjoy breaking complex problems into smaller, manageable
          steps and developing practical solutions.
        </p>
      </div>

      {/* Continuous Learning */}
      <div className="group rounded-3xl border border-gray-800 bg-gray-950/80 p-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-500/5">
        <p className="text-sm text-gray-600">
          02
        </p>

        <h3 className="mt-5 text-xl font-semibold">
          Continuous Learning
        </h3>

        <p className="mt-4 leading-7 text-gray-500">
          I continuously learn new technologies and strengthen my
          programming skills through projects and hands-on practice.
        </p>
      </div>

      {/* Adaptability */}
      <div className="group rounded-3xl border border-gray-800 bg-gray-950/80 p-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/5">
        <p className="text-sm text-gray-600">
          03
        </p>

        <h3 className="mt-5 text-xl font-semibold">
          Adaptability
        </h3>

        <p className="mt-4 leading-7 text-gray-500">
          My ECE background and software projects have helped me
          adapt across different technical domains.
        </p>
      </div>

      {/* Team Collaboration */}
      <div className="group rounded-3xl border border-gray-800 bg-gray-950/80 p-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-500/5">
        <p className="text-sm text-gray-600">
          04
        </p>

        <h3 className="mt-5 text-xl font-semibold">
          Team Collaboration
        </h3>

        <p className="mt-4 leading-7 text-gray-500">
          I value clear communication, knowledge sharing, and
          working effectively with others to achieve common goals.
        </p>
      </div>

      {/* Technical Curiosity */}
      <div className="group rounded-3xl border border-gray-800 bg-gray-950/80 p-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/5">
        <p className="text-sm text-gray-600">
          05
        </p>

        <h3 className="mt-5 text-xl font-semibold">
          Technical Curiosity
        </h3>

        <p className="mt-4 leading-7 text-gray-500">
          I like exploring software development, AI, computer vision,
          and emerging technologies through practical experimentation.
        </p>
      </div>

      {/* Growth Mindset */}
      <div className="group rounded-3xl border border-gray-800 bg-gray-950/80 p-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-500/5">
        <p className="text-sm text-gray-600">
          06
        </p>

        <h3 className="mt-5 text-xl font-semibold">
          Growth Mindset
        </h3>

        <p className="mt-4 leading-7 text-gray-500">
          I actively seek feedback, identify areas for improvement,
          and work consistently toward becoming a better engineer.
        </p>
      </div>

    </div>
  </div>
</section>
{/* Education */}
<section
  id="education"
  className="relative overflow-hidden border-t border-gray-900 bg-black px-6 py-28"
>
  <div className="pointer-events-none absolute inset-0">
    <div className="absolute left-[-10%] top-[20%] h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
    <div className="absolute right-[-10%] bottom-[10%] h-72 w-72 rounded-full bg-violet-500/10 blur-[120px]" />
  </div>

  <div className="relative mx-auto max-w-6xl">

    {/* Heading */}
    <div className="mb-14 max-w-3xl">
      <p className="mb-3 text-sm uppercase tracking-[0.25em] text-blue-400">
        Education
      </p>

      <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
        My academic journey.
      </h2>

      <p className="mt-5 text-lg leading-8 text-gray-500">
        My engineering background provided the foundation for my interest
        in software development, artificial intelligence, and technology.
      </p>
    </div>

    {/* B.Tech */}
    <div className="group rounded-3xl border border-gray-800 bg-gray-950/80 p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/5 md:p-10">

      <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">

        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-1.5 text-xs text-blue-300">
              2021 – 2025
            </span>

            <span className="rounded-full border border-gray-800 px-4 py-1.5 text-xs text-gray-500">
              B.Tech
            </span>
          </div>

          <h3 className="mt-6 text-2xl font-semibold sm:text-3xl">
            Electronics &amp; Communication Engineering
          </h3>

          <p className="mt-3 text-lg text-gray-400">
            Marri Laxman Reddy Institute of Technology and Management
          </p>

          <p className="mt-5 max-w-2xl leading-7 text-gray-500">
            Built a strong foundation in electronics, communication systems,
            programming, embedded technologies, computer vision, and
            software development.
          </p>
        </div>

        {/* CGPA */}
        <div className="shrink-0 rounded-2xl border border-gray-800 bg-black p-6 md:min-w-[150px] md:text-center">
          <p className="text-4xl font-bold">
            8.18
          </p>

          <p className="mt-2 text-sm text-gray-500">
            CGPA / 10
          </p>
        </div>

      </div>

      {/* Education Details */}
      <div className="mt-10 grid gap-6 border-t border-gray-900 pt-8 sm:grid-cols-3">

        <div>
          <p className="text-sm text-gray-600">
            Degree
          </p>

          <p className="mt-2 text-gray-300">
            Bachelor of Technology
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-600">
            Specialization
          </p>

          <p className="mt-2 text-gray-300">
            Electronics &amp; Communication Engineering
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-600">
            Graduation
          </p>

          <p className="mt-2 text-gray-300">
            2025
          </p>
        </div>

      </div>
      
    </div>
{/* Intermediate */}
<div className="group mt-6 rounded-3xl border border-gray-800 bg-gray-950/80 p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/5 md:p-10">

  <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">

    <div>
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-1.5 text-xs text-blue-300">
          2019 – 2021
        </span>

        <span className="rounded-full border border-gray-800 px-4 py-1.5 text-xs text-gray-500">
          Intermediate
        </span>
      </div>

      <h3 className="mt-6 text-2xl font-semibold sm:text-3xl">
        Intermediate
      </h3>

      <p className="mt-3 text-lg text-gray-400">
        SR Junior College
      </p>

      <p className="mt-3 text-gray-500">
        Mathematics, Physics &amp; Chemistry (MPC)
      </p>
    </div>

    {/* Percentage */}
    <div className="shrink-0 rounded-2xl border border-gray-800 bg-black p-6 md:min-w-[150px] md:text-center">
      <p className="text-4xl font-bold">
        95.6%
      </p>

      <p className="mt-2 text-sm text-gray-500">
        Percentage
      </p>
    </div>

  </div>

  {/* Details */}
  <div className="mt-10 grid gap-6 border-t border-gray-900 pt-8 sm:grid-cols-3">

    <div>
      <p className="text-sm text-gray-600">
        Qualification
      </p>

      <p className="mt-2 text-gray-300">
        Intermediate
      </p>
    </div>

    <div>
      <p className="text-sm text-gray-600">
        Stream
      </p>

      <p className="mt-2 text-gray-300">
        MPC
      </p>
    </div>

    <div>
      <p className="text-sm text-gray-600">
        Year
      </p>

      <p className="mt-2 text-gray-300">
        2021
      </p>
    </div>

  </div>

</div>
{/* SSC */}
<div className="group mt-6 rounded-3xl border border-gray-800 bg-gray-950/80 p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-violet-500/40 hover:shadow-2xl hover:shadow-violet-500/5 md:p-10">

  <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">

    <div>
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-1.5 text-xs text-violet-300">
          2019
        </span>

        <span className="rounded-full border border-gray-800 px-4 py-1.5 text-xs text-gray-500">
          SSC
        </span>
      </div>

      <h3 className="mt-6 text-2xl font-semibold sm:text-3xl">
        Secondary School Certificate
      </h3>

      <p className="mt-3 text-lg text-gray-400">
        Abhyudaya High School
      </p>

      <p className="mt-3 text-gray-500">
        Secondary School Education
      </p>
    </div>

    {/* Percentage */}
    <div className="shrink-0 rounded-2xl border border-gray-800 bg-black p-6 md:min-w-[150px] md:text-center">
      <p className="text-4xl font-bold">
        92%
      </p>

      <p className="mt-2 text-sm text-gray-500">
        Percentage
      </p>
    </div>

  </div>

  {/* Details */}
  <div className="mt-10 grid gap-6 border-t border-gray-900 pt-8 sm:grid-cols-2">

    <div>
      <p className="text-sm text-gray-600">
        Qualification
      </p>

      <p className="mt-2 text-gray-300">
        SSC
      </p>
    </div>

    <div>
      <p className="text-sm text-gray-600">
        Year
      </p>

      <p className="mt-2 text-gray-300">
        2019
      </p>
    </div>

  </div>

</div>

  </div>
</section>

           {/* Projects */}
<section
  id="projects"
  className="relative overflow-hidden border-t border-gray-900 bg-black px-6 py-28"
>
  {/* Background glow */}
  <div className="pointer-events-none absolute inset-0">
    <div className="absolute left-[-10%] top-[20%] h-80 w-80 rounded-full bg-blue-500/10 blur-[130px]" />
    <div className="absolute right-[-10%] bottom-[10%] h-80 w-80 rounded-full bg-violet-500/10 blur-[130px]" />
  </div>

  <div className="relative mx-auto max-w-6xl">

    {/* Section heading */}
    <div className="mb-14 max-w-3xl">
      <p className="mb-3 text-sm uppercase tracking-[0.25em] text-blue-400">
        Featured Projects
      </p>

      <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Things I&apos;ve built.
      </h2>

      <p className="mt-5 text-lg leading-8 text-gray-500">
        Projects where I applied software development, artificial
        intelligence, computer vision, and embedded technologies to
        solve practical problems.
      </p>
    </div>

    {/* Projects Grid */}
    <div className="grid gap-6 md:grid-cols-2">

      {/* Project 1 */}
      <article className="group animate-[fadeInUp_0.8s_ease-out_0.1s_both] overflow-hidden rounded-3xl border border-gray-800 bg-gray-950/80 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/5">

        {/* Project visual header */}
        {/* Project Image */}
<div className="relative h-56 overflow-hidden border-b border-gray-800">
  <Image
    src="/ece-ai-chatbot.png"
    alt="ECE Syllabus AI Chatbot"
    width={800}
    height={450}
    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
  />

  {/* Dark overlay */}
  <div className="absolute inset-0 bg-black/20 transition duration-500 group-hover:bg-black/5" />

  {/* Project number */}
  <span className="absolute left-4 top-4 rounded-lg border border-white/20 bg-black/70 px-3 py-1.5 text-sm font-semibold text-white backdrop-blur-sm">
    01
  </span>

  {/* Category */}
  <span className="absolute right-4 top-4 rounded-full border border-blue-400/30 bg-black/70 px-4 py-1.5 text-xs text-blue-300 backdrop-blur-sm">
    AI / LLM
  </span>
</div>

        {/* Content */}
        <div className="p-8">

          <h3 className="text-2xl font-semibold transition group-hover:text-white">
            ECE Syllabus AI Chatbot
          </h3>

          <p className="mt-4 leading-7 text-gray-500">
            An AI-powered assistant designed for ECE students to retrieve
            syllabus-aligned information and provide focused academic
            assistance.
          </p>

          {/* Technologies */}
          <div className="mt-6 flex flex-wrap gap-2">
            {["Python", "Streamlit", "Local LLM", "JSON"].map(
              (tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-gray-800 bg-black px-3 py-1.5 text-xs text-gray-400 transition group-hover:border-gray-700 group-hover:text-gray-300"
                >
                  {tech}
                </span>
              )
            )}
          </div>

          {/* GitHub */}
          <div className="mt-8">
            <a
              href="https://github.com/udayreddy-86"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-gray-300 transition hover:text-white"
            >
              View on GitHub
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>

        </div>
      </article>

      {/* Project 2 */}
<article className="group animate-[fadeInUp_0.8s_ease-out_0.2s_both] overflow-hidden rounded-3xl border border-gray-800 bg-gray-950/80 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/5">

 <div className="relative h-56 overflow-hidden border-b border-gray-800">
  <Image
    src="/robotic-system.png"
    alt="Multimode Robotic System"
    width={800}
    height={450}
    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
  />

  {/* Dark overlay */}
  <div className="absolute inset-0 bg-black/20 transition duration-500 group-hover:bg-black/5" />

  {/* Project number */}
  <span className="absolute left-4 top-4 rounded-lg border border-white/20 bg-black/70 px-3 py-1.5 text-sm font-semibold text-white backdrop-blur-sm">
    02
  </span>

  {/* Category */}
  <span className="absolute right-4 top-4 rounded-full border border-blue-400/30 bg-black/70 px-4 py-1.5 text-xs text-blue-300 backdrop-blur-sm">
    Embedded / Robotics
  </span>
</div>
  

  <div className="p-8">

    <h3 className="text-2xl font-semibold">
      Multimode Robotic System
    </h3>

    <p className="mt-4 leading-7 text-gray-500">
      A versatile robotic system designed with multiple operating modes,
      including line following and obstacle avoidance, with applications
      in automation and surveillance.
    </p>

    <div className="mt-6 flex flex-wrap gap-2">
      {[
        "Arduino",
        "Ultrasonic Sensor",
        "IR Sensor",
        "Motor Driver",
        "Embedded Systems",
      ].map((tech) => (
        <span
          key={tech}
          className="rounded-full border border-gray-800 bg-black px-3 py-1.5 text-xs text-gray-400 transition group-hover:border-gray-700 group-hover:text-gray-300"
        >
          {tech}
        </span>
      ))}
    </div>

    <div className="mt-8">
      <a
        href="https://github.com/udayreddy-86"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-300 transition hover:text-white"
      >
        View on GitHub
        <ArrowUpRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </a>
    </div>

  </div>
</article>

      {/* Project 3 */}
      <article className="group animate-[fadeInUp_0.8s_ease-out_0.3s_both] overflow-hidden rounded-3xl border border-gray-800 bg-gray-950/80 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/5">

       {/* Project Image */}
<div className="relative h-56 overflow-hidden border-b border-gray-800">
  <Image
    src="/remote-surveillance.png"
    alt="Remote Surveillance System"
    width={800}
    height={450}
    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
  />

  {/* Dark overlay */}
  <div className="absolute inset-0 bg-black/20 transition duration-500 group-hover:bg-black/5" />

  {/* Project number */}
  <span className="absolute left-4 top-4 rounded-lg border border-white/20 bg-black/70 px-3 py-1.5 text-sm font-semibold text-white backdrop-blur-sm">
    03
  </span>

  {/* Category */}
  <span className="absolute right-4 top-4 rounded-full border border-blue-400/30 bg-black/70 px-4 py-1.5 text-xs text-blue-300 backdrop-blur-sm">
    Embedded / IoT
  </span>
</div>

<div className="p-8">

  <h3 className="text-2xl font-semibold">
    Remote Surveillance System
  </h3>

  <p className="mt-4 leading-7 text-gray-500">
    A web-controlled robotic surveillance system using ESP32 and
    ESP32-CAM for remote monitoring, live video streaming, and
    real-time control through a mobile device.
  </p>

  <div className="mt-6 flex flex-wrap gap-2">
    {["ESP32", "ESP32-CAM", "IoT", "HTTP", "WebSockets"].map(
      (tech) => (
        <span
          key={tech}
          className="rounded-full border border-gray-800 bg-black px-3 py-1.5 text-xs text-gray-400 transition group-hover:border-gray-700 group-hover:text-gray-300"
        >
          {tech}
        </span>
      )
    )}
  </div>

  <div className="mt-8">
    <a
      href="https://github.com/udayreddy-86"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-sm font-medium text-gray-300 transition hover:text-white"
    >
      View on GitHub
      <ArrowUpRight
        size={16}
        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
      />
    </a>
  </div>

</div>
      </article>

      {/* Project 4 */}
      <article className="group animate-[fadeInUp_0.8s_ease-out_0.4s_both] overflow-hidden rounded-3xl border border-gray-800 bg-gray-950/80 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-violet-500/40 hover:shadow-2xl hover:shadow-violet-500/5">

       {/* Project Image */}
<div className="relative h-56 overflow-hidden border-b border-gray-800">
  <Image
    src="/product-landing.png"
    alt="Product Landing Page"
    width={800}
    height={450}
    className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
  />

  {/* Dark overlay */}
  <div className="absolute inset-0 bg-black/10 transition duration-500 group-hover:bg-black/0" />

  {/* Project number */}
  <span className="absolute left-4 top-4 rounded-lg border border-white/20 bg-black/70 px-3 py-1.5 text-sm font-semibold text-white backdrop-blur-sm">
    04
  </span>

  {/* Category */}
  <span className="absolute right-4 top-4 rounded-full border border-violet-400/30 bg-black/70 px-4 py-1.5 text-xs text-violet-300 backdrop-blur-sm">
    Web Development
  </span>
</div>

{/* Project Content */}
<div className="p-8">

  <h3 className="text-2xl font-semibold">
    Product Landing Page
  </h3>

  <p className="mt-4 leading-7 text-gray-500">
    A responsive product landing page focused on clean UI, structured
    layouts, responsive design, and a polished user experience.
  </p>

  {/* Technologies */}
  <div className="mt-6 flex flex-wrap gap-2">
    {[
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Design",
    ].map((tech) => (
      <span
        key={tech}
        className="rounded-full border border-gray-800 bg-black px-3 py-1.5 text-xs text-gray-400 transition group-hover:border-gray-700 group-hover:text-gray-300"
      >
        {tech}
      </span>
    ))}
  </div>

  {/* GitHub */}
  <div className="mt-8">
    <a
      href="https://github.com/udayreddy-86"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-sm font-medium text-gray-300 transition hover:text-white"
    >
      View on GitHub
      <ArrowUpRight
        size={16}
        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
      />
    </a>
  </div>

</div>
</article>

</div>
</div>
</section>

      {/* Certifications */}
      <section
        id="certifications"
       className="relative overflow-hidden border-t border-gray-900 bg-black px-6 pt-28 pb-16"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-14">
            <p className="mb-3 text-sm uppercase tracking-[0.25em] text-gray-500">
              Certifications
            </p>

            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Continuous learning.
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-500">
              Certifications and learning experiences that support my
              software engineering journey.
            </p>
          </div>

 {/* Certification 1 */}
<div className="group rounded-2xl border border-gray-800 bg-gray-950 p-7 transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/5">

  <div className="flex items-start justify-between">
    <div>
      <p className="text-sm text-gray-500">
        IBM
      </p>

      <h3 className="mt-3 text-xl font-semibold">
        Introduction to Software Engineering
      </h3>
    </div>

    <span className="text-sm text-gray-600">
      01
    </span>
  </div>

  <p className="mt-5 text-sm leading-6 text-gray-500">
    Foundational concepts in software engineering, development
    practices, and modern software development workflows.
  </p>

  <p className="mt-5 text-xs uppercase tracking-wider text-gray-600">
    2025
  </p>

  {/* View Certificate */}
  <div className="mt-6 border-t border-gray-900 pt-5">
    <a
      href="/ibm-software-engineering.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-sm font-medium text-gray-300 transition hover:text-white"
    >
      View Certificate
      <ArrowUpRight
        size={16}
        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
      />
    </a>
  </div>

</div>
         {/* Certification 2 */}
<div className="group rounded-2xl border border-gray-800 bg-gray-950 p-7 transition-all duration-500 hover:-translate-y-2 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-500/5">

  <div className="flex items-start justify-between">
    <div>
      <p className="text-sm text-gray-500">
        Programming
      </p>

      <h3 className="mt-3 text-xl font-semibold">
        Programming in Java
      </h3>
    </div>

    <span className="text-sm text-gray-600">
      02
    </span>
  </div>

  <p className="mt-5 text-sm leading-6 text-gray-500">
    Demonstrated foundational knowledge of Java programming,
    object-oriented concepts, and core programming principles.
  </p>

  <p className="mt-5 text-xs uppercase tracking-wider text-gray-600">
    Certification
  </p>

  {/* View Certificate */}
  <div className="mt-6 border-t border-gray-900 pt-5">
    <a
      href="/java-programming.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-sm font-medium text-gray-300 transition hover:text-white"
    >
      View Certificate
      <ArrowUpRight
        size={16}
        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
      />
    </a>
  </div>

</div>
          </div>
        
      </section>
            {/* Contact */}
<section
  id="contact"
  className="border-t border-gray-900 bg-black px-6 py-28"
>
  <div className="mx-auto max-w-6xl">
    <div className="grid gap-14 md:grid-cols-2">

      {/* Contact intro */}
      <div>
        <p className="mb-3 text-sm uppercase tracking-[0.25em] text-gray-500">
          Contact
        </p>

        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Let&apos;s build something useful.
        </h2>

        <p className="mt-6 max-w-xl text-lg leading-8 text-gray-500">
          I am open to entry-level software development, AI, and
          technology opportunities. If you have an opportunity or would
          like to discuss a project, feel free to reach out.
        </p>

        <div className="mt-10 space-y-5">

          {/* Email */}
          <a
            href="mailto:nalimelaudayreddy@gmail.com"
            className="group flex items-center gap-4 text-gray-300 transition hover:text-white"
          >
            <span className="rounded-xl border border-gray-800 bg-black p-3 text-gray-500 transition group-hover:border-gray-600 group-hover:text-white">
              <Mail size={18} />
            </span>

            <span>
              <span className="block text-xs uppercase tracking-wider text-gray-600">
                Email
              </span>

              <span className="mt-1 block">
                nalimelaudayreddy@gmail.com
              </span>
            </span>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/uday-reddy86/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 text-gray-300 transition hover:text-white"
          >
            <span className="rounded-xl border border-gray-800 bg-black p-3 text-gray-500 transition group-hover:border-gray-600 group-hover:text-white">
              <FaLinkedinIn size={18} />
            </span>

            <span>
              <span className="block text-xs uppercase tracking-wider text-gray-600">
                LinkedIn
              </span>

              <span className="mt-1 block">
                Connect with me
              </span>
            </span>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/udayreddy-86"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 text-gray-300 transition hover:text-white"
          >
            <span className="rounded-xl border border-gray-800 bg-black p-3 text-gray-500 transition group-hover:border-gray-600 group-hover:text-white">
              <FaGithub size={18} />
            </span>

            <span>
              <span className="block text-xs uppercase tracking-wider text-gray-600">
                GitHub
              </span>

              <span className="mt-1 block">
                View my projects
              </span>
            </span>
          </a>

        </div>
      </div>

      {/* Contact card */}
      <div className="rounded-3xl border border-gray-800 bg-gray-950 p-8">
        <p className="text-sm uppercase tracking-wider text-gray-500">
          Get in touch
        </p>

        <h3 className="mt-4 text-2xl font-semibold">
          Have an opportunity?
        </h3>

        <p className="mt-4 leading-7 text-gray-500">
          I would be happy to connect and discuss software development,
          artificial intelligence, web development, or other technology
          opportunities.
        </p>

        <div className="mt-8 space-y-4">

          {/* Email Button */}
          <a
            href="mailto:nalimelaudayreddy@gmail.com"
            className="flex items-center justify-between rounded-2xl border border-gray-800 px-5 py-4 text-sm text-gray-300 transition hover:border-gray-600 hover:bg-white hover:text-black"
          >
            <span className="inline-flex items-center gap-3">
              <Mail size={18} />
              Send me an email
            </span>

            <ArrowUpRight size={17} />
          </a>

          {/* LinkedIn Button */}
          <a
            href="https://www.linkedin.com/in/uday-reddy86/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-2xl border border-gray-800 px-5 py-4 text-sm text-gray-300 transition hover:border-gray-600 hover:bg-white hover:text-black"
          >
            <span className="inline-flex items-center gap-3">
              <FaLinkedinIn size={18} />
              Connect on LinkedIn
            </span>

            <ArrowUpRight size={17} />
          </a>

        </div>
      </div>

    </div>
  </div>
</section>

      {/* Footer */}
      <footer className="border-t border-gray-900 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-gray-600 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Nalimela Uday Reddy. All rights
            reserved.
          </p>

          <div className="flex gap-5">
            <a
              href="https://github.com/udayreddy-86"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/uday-reddy86/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              LinkedIn
            </a>

            <a
              href="https://leetcode.com/u/Uday_Reddy86/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              LeetCode
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}