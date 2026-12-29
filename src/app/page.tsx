"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import {
  Mail,
  ArrowUpRight,
  ArrowDownToLine,
  X,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

// ==========================================
// 1. INLINE CONTACT MODAL COMPONENT
// ==========================================
interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface ProjectCardData {
  id: string;
  category: string;
  title: string;
  desc: string;
  img: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
}

function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const validate = (values: FormState): FormErrors => {
    const errs: FormErrors = {};
    if (!values.name.trim()) {
      errs.name = "Your name is required.";
    } else if (values.name.trim().length < 2) {
      errs.name = "Name must be at least 2 characters.";
    }

    if (!values.email.trim()) {
      errs.email = "Your email address is required.";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) {
      errs.email = "Please enter a valid email address.";
    }

    if (!values.subject.trim()) {
      errs.subject = "Subject is required.";
    }

    if (!values.message.trim()) {
      errs.message = "Please write a message.";
    } else if (values.message.trim().length < 10) {
      errs.message = "Message must be at least 10 characters long.";
    }
    return errs;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const updated = { ...formData, [name]: value };
    setFormData(updated);

    if (touched[name]) {
      setErrors(validate(updated));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validate(formData));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true,
    });

    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitting(true);
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setIsSubmitting(false);
      setIsSuccess(true);
    }
  };

  const resetAndClose = () => {
    setIsSuccess(false);
    setFormData({ name: "", email: "", subject: "", message: "" });
    setErrors({});
    setTouched({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={resetAndClose}
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
      />
      <div className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-slate-700/80 bg-slate-900/95 p-6 shadow-2xl backdrop-blur-2xl transition-all sm:p-8">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h3 className="text-xl font-bold text-white">Send a Message</h3>
            <p className="text-xs text-slate-400">
              Get in touch directly for collaborations or opportunities.
            </p>
          </div>
          <button
            onClick={resetAndClose}
            aria-label="Close modal"
            className="rounded-full p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {isSuccess ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="mb-4 rounded-full bg-emerald-500/10 p-3 text-emerald-400">
              <CheckCircle2 size={48} />
            </div>
            <h4 className="text-2xl font-bold text-white">Message Sent!</h4>
            <p className="mt-2 max-w-sm text-sm text-slate-400">
              Thanks for reaching out,{" "}
              <span className="font-semibold text-slate-200">
                {formData.name}
              </span>
              . I will review your message and reply shortly.
            </p>
            <button
              onClick={resetAndClose}
              className="mt-8 rounded-full bg-cyan-500 px-6 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Your Name"
                  className={`mt-1.5 w-full rounded-xl border bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:ring-1 ${
                    touched.name && errors.name
                      ? "border-red-500/60 focus:border-red-500 focus:ring-red-500"
                      : "border-slate-800 focus:border-cyan-400 focus:ring-cyan-400"
                  }`}
                />
                {touched.name && errors.name && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                    <AlertCircle size={12} /> {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="name@example.com"
                  className={`mt-1.5 w-full rounded-xl border bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:ring-1 ${
                    touched.email && errors.email
                      ? "border-red-500/60 focus:border-red-500 focus:ring-red-500"
                      : "border-slate-800 focus:border-cyan-400 focus:ring-cyan-400"
                  }`}
                />
                {touched.email && errors.email && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                    <AlertCircle size={12} /> {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Software Development Opportunity"
                className={`mt-1.5 w-full rounded-xl border bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:ring-1 ${
                  touched.subject && errors.subject
                    ? "border-red-500/60 focus:border-red-500 focus:ring-red-500"
                    : "border-slate-800 focus:border-cyan-400 focus:ring-cyan-400"
                }`}
              />
              {touched.subject && errors.subject && (
                <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                  <AlertCircle size={12} /> {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Message
              </label>
              <textarea
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Hi Uday, I would love to connect about..."
                className={`mt-1.5 w-full rounded-xl border bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:ring-1 ${
                  touched.message && errors.message
                    ? "border-red-500/60 focus:border-red-500 focus:ring-red-500"
                    : "border-slate-800 focus:border-cyan-400 focus:ring-cyan-400"
                }`}
              />
              {touched.message && errors.message && (
                <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                  <AlertCircle size={12} /> {errors.message}
                </p>
              )}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 py-3 text-sm font-semibold text-slate-950 shadow-md shadow-cyan-500/20 transition-all hover:brightness-110 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

// ==========================================
// 2. MAIN HOMEPAGE
// ==========================================
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="portfolio-background min-h-screen text-slate-100 selection:bg-cyan-500 selection:text-black">
      {/* Contact Modal */}
      <ContactModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />

      {/* Sticky Navbar */}
      <nav className="sticky top-0 z-40 border-b border-white/[0.06] bg-slate-950/70 backdrop-blur-xl transition-all duration-300">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="group text-2xl font-bold tracking-tight text-white transition">
            UDAY<span className="text-cyan-400 transition-colors duration-300 group-hover:text-violet-400">.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-400 md:flex">
            <a href="#about" className="transition duration-200 hover:text-cyan-400">About</a>
            <a href="#skills" className="transition duration-200 hover:text-cyan-400">Skills</a>
            <a href="#strengths" className="transition duration-200 hover:text-cyan-400">Strengths</a>
            <a href="#education" className="transition duration-200 hover:text-cyan-400">Education</a>
            <a href="#projects" className="transition duration-200 hover:text-cyan-400">Projects</a>
            <a href="#certifications" className="transition duration-200 hover:text-cyan-400">Certifications</a>
            <a href="#contact" className="transition duration-200 hover:text-cyan-400">Contact</a>
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="hidden rounded-full border border-cyan-500/30 bg-slate-900/80 px-5 py-2 text-sm font-medium text-slate-200 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-500 hover:text-slate-950 hover:shadow-lg hover:shadow-cyan-500/20 md:block"
          >
            Let&apos;s Talk
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-xl border border-slate-800 bg-slate-900/80 p-2.5 text-slate-300 transition duration-200 hover:border-slate-700 hover:text-white md:hidden"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {menuOpen && (
          <div className="mx-6 mb-4 rounded-2xl border border-slate-800 bg-slate-950/95 p-6 shadow-2xl backdrop-blur-2xl md:hidden">
            <div className="flex flex-col gap-5 text-sm font-medium text-slate-400">
              <a href="#about" onClick={() => setMenuOpen(false)} className="transition hover:text-cyan-400">About</a>
              <a href="#skills" onClick={() => setMenuOpen(false)} className="transition hover:text-cyan-400">Skills</a>
              <a href="#strengths" onClick={() => setMenuOpen(false)} className="transition hover:text-cyan-400">Strengths</a>
              <a href="#education" onClick={() => setMenuOpen(false)} className="transition hover:text-cyan-400">Education</a>
              <a href="#projects" onClick={() => setMenuOpen(false)} className="transition hover:text-cyan-400">Projects</a>
              <a href="#certifications" onClick={() => setMenuOpen(false)} className="transition hover:text-cyan-400">Certifications</a>
              <a href="#contact" onClick={() => setMenuOpen(false)} className="transition hover:text-cyan-400">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative mx-auto flex min-h-[calc(100vh-80px)] max-w-6xl items-center px-6 py-20">
        <div className="grid w-full items-center gap-14 md:grid-cols-[1.2fr_0.8fr]">
          <div className="animate-[fadeInUp_0.8s_cubic-bezier(0.16,1,0.3,1)_both]">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium tracking-wide text-emerald-300 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
              </span>
              Available for opportunities
            </div>

            <p className="mb-3 text-lg font-medium text-slate-400">Hello, I&apos;m</p>

            <h1 className="text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl md:text-7xl">
              <span className="bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                Nalimela
              </span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                Uday Reddy
              </span>
            </h1>

            <h2 className="mt-6 text-xl font-medium leading-8 text-slate-300 sm:text-3xl">
              Software Developer{" "}
              <span className="text-slate-600">|</span>{" "}
              <span className="whitespace-nowrap bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                AI Enthusiast
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:mt-6 sm:text-lg">
              Electronics & Communication Engineering graduate passionate about
              software development, artificial intelligence, and building practical technology solutions.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-7 py-3.5 font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-cyan-500/30 hover:brightness-110"
              >
                View Projects
              </a>

              <a
                href="/resume.pdf"
                className="group rounded-full border border-slate-700/80 bg-slate-900/60 px-7 py-3.5 font-medium text-slate-200 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-500 hover:bg-slate-800 hover:text-white"
              >
                <span className="inline-flex items-center gap-2">
                  Download Resume
                  <ArrowDownToLine size={16} className="transition-transform duration-300 group-hover:translate-y-0.5" />
                </span>
              </a>
            </div>

            <div className="mt-10 flex items-center gap-3.5">
              <a
                href="https://github.com/udayreddy-86"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="group rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-slate-400 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/50 hover:bg-slate-900 hover:text-cyan-400"
              >
                <FaGithub size={19} />
              </a>
              <a
                href="https://www.linkedin.com/in/uday-reddy86/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="group rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-slate-400 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/50 hover:bg-slate-900 hover:text-cyan-400"
              >
                <FaLinkedinIn size={19} />
              </a>
              <button
                onClick={() => setModalOpen(true)}
                aria-label="Contact Modal"
                className="group rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-slate-400 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/50 hover:bg-slate-900 hover:text-cyan-400"
              >
                <Mail size={19} />
              </button>
              <a
                href="https://leetcode.com/u/Uday_Reddy86/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="group rounded-xl border border-slate-800 bg-slate-950/60 px-3.5 py-3 text-xs font-semibold text-slate-400 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/50 hover:bg-slate-900 hover:text-cyan-400"
              >
                <SiLeetcode size={19} />
              </a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="relative">
              <div className="animate-pulse-glow absolute -inset-6 rounded-full bg-gradient-to-tr from-cyan-500/20 to-violet-500/20 blur-3xl"></div>
              <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-950/90 p-2 shadow-2xl backdrop-blur-xl animate-[fadeInUp_1s_cubic-bezier(0.16,1,0.3,1)_0.2s_both]">
                <div className="overflow-hidden rounded-[2rem]">
                  <Image
                    src="/pic.png"
                    alt="Nalimela Uday Reddy"
                    width={500}
                    height={500}
                    priority
                    className="h-[380px] w-[380px] object-cover object-top transition duration-700 ease-out hover:scale-105"
                  />
                </div>
              </div>
              <div className="glass-card absolute -bottom-5 -left-5 rounded-2xl p-4 shadow-xl transition-transform duration-300 hover:-translate-y-1">
                <p className="text-xs font-medium uppercase tracking-wider text-cyan-400">Focus</p>
                <p className="font-semibold text-white">Software & AI</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative border-t border-slate-800/80 bg-slate-950/40 px-6 py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">About Me</p>
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Building with curiosity.</h2>
          </div>
          <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6 text-lg leading-relaxed text-slate-400">
              <p>
                I am an Electronics & Communication Engineering graduate with a strong interest in software development,
                artificial intelligence, and modern web technologies.
              </p>
              <p>
                I enjoy transforming ideas into practical applications and continuously improving my skills through
                projects, coding practice, and hands-on learning.
              </p>
              <p>
                My goal is to begin my career in the IT industry as a software developer and contribute to meaningful
                technology solutions while continuing to grow as an engineer.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card rounded-2xl p-6 transition hover:border-cyan-500/40">
                <p className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-3xl font-bold text-transparent">8.18</p>
                <p className="mt-2 text-sm text-slate-400">B.Tech CGPA</p>
              </div>
              <div className="glass-card rounded-2xl p-6 transition hover:border-cyan-500/40">
                <p className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-3xl font-bold text-transparent">2025</p>
                <p className="mt-2 text-sm text-slate-400">Graduate</p>
              </div>
              <div className="glass-card rounded-2xl p-6 transition hover:border-cyan-500/40">
                <p className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-3xl font-bold text-transparent">AI</p>
                <p className="mt-2 text-sm text-slate-400">Focus Area</p>
              </div>
              <div className="glass-card rounded-2xl p-6 transition hover:border-cyan-500/40">
                <p className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-3xl font-bold text-transparent">ECE</p>
                <p className="mt-2 text-sm text-slate-400">Engineering</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative overflow-hidden border-t border-slate-800/80 bg-slate-950/20 px-6 py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">Technical Skills</p>
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Tools I use to build.</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-400">
              A combination of programming, software development, artificial intelligence, cloud technologies, databases, and embedded systems.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { id: "01", icon: "</>", title: "Programming", desc: "Core programming languages and problem-solving fundamentals.", skills: ["Python", "Java", "C", "C++", "C#", "JavaScript"] },
              { id: "02", icon: "◈", title: "Web Development", desc: "Building responsive and modern web applications.", skills: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Node.js", "React"] },
              { id: "03", icon: "◫", title: "Databases", desc: "Working with relational and NoSQL data storage systems.", skills: ["SQL", "MySQL", "PostgreSQL", "MongoDB"] },
              { id: "04", icon: "✦", title: "AI & Machine Learning", desc: "Computer vision and machine learning technologies.", skills: ["TensorFlow", "PyTorch", "Keras", "OpenCV", "YOLO", "DeepSORT"] },
              { id: "05", icon: "☁", title: "Cloud & Tools", desc: "Development tools, cloud platforms, and collaboration workflows.", skills: ["AWS", "Azure", "GCP", "Git", "GitHub", "Docker"] },
              { id: "06", icon: "⚙", title: "Embedded & IoT", desc: "Hardware-focused development, IoT, and embedded technologies.", skills: ["ESP32", "Arduino", "IoT", "Sensors", "Embedded Systems", "VLSI Basics"] },
            ].map((group) => (
              <div key={group.id} className="glass-card group rounded-3xl p-7 transition-all duration-500 hover:-translate-y-2 hover:border-cyan-500/40 hover:bg-slate-900/80">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/60 bg-slate-900 font-mono text-cyan-400">{group.icon}</span>
                  <span className="font-mono text-xs text-slate-600">{group.id}</span>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{group.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{group.desc}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span key={skill} className="rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strengths Section */}
      <section id="strengths" className="relative overflow-hidden border-t border-slate-800/80 bg-slate-950/40 px-6 py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">Professional Strengths</p>
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">How I approach my work.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { num: "01", title: "Problem Solving", desc: "I enjoy breaking complex problems into smaller, manageable steps and developing practical solutions." },
              { num: "02", title: "Continuous Learning", desc: "I continuously learn new technologies and strengthen my programming skills through projects and hands-on practice." },
              { num: "03", title: "Adaptability", desc: "My ECE background and software projects have helped me adapt across different technical domains." },
              { num: "04", title: "Team Collaboration", desc: "I value clear communication, knowledge sharing, and working effectively with others to achieve common goals." },
              { num: "05", title: "Technical Curiosity", desc: "I like exploring software development, AI, computer vision, and emerging technologies through practical experimentation." },
              { num: "06", title: "Growth Mindset", desc: "I actively seek feedback, identify areas for improvement, and work consistently toward becoming a better engineer." },
            ].map((strength) => (
              <div key={strength.num} className="glass-card group rounded-3xl p-8 transition-all duration-500 hover:-translate-y-2 hover:border-cyan-500/40 hover:bg-slate-900/80">
                <span className="font-mono text-sm font-medium text-slate-600 group-hover:text-cyan-400">{strength.num}</span>
                <h3 className="mt-5 text-xl font-semibold text-white">{strength.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-400">{strength.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="relative overflow-hidden border-t border-slate-800/80 bg-slate-950/20 px-6 py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">Education</p>
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">My academic journey.</h2>
          </div>
          <div className="space-y-6">
            <div className="glass-card rounded-3xl p-8 transition hover:border-cyan-500/40 md:p-10">
              <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-medium text-cyan-300">2021 – 2025</span>
                    <span className="rounded-full border border-slate-700/80 bg-slate-900/60 px-4 py-1.5 text-xs font-medium text-slate-400">B.Tech</span>
                  </div>
                  <h3 className="mt-6 text-2xl font-bold text-white sm:text-3xl">Electronics &amp; Communication Engineering</h3>
                  <p className="mt-3 text-lg font-medium text-cyan-400/90">Marri Laxman Reddy Institute of Technology and Management</p>
                  <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-400">
                    Built a strong foundation in electronics, communication systems, programming, embedded technologies, computer vision, and software development.
                  </p>
                </div>
                <div className="shrink-0 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 text-left md:min-w-[160px] md:text-center">
                  <p className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-4xl font-extrabold text-transparent">8.18</p>
                  <p className="mt-2 text-xs font-medium text-slate-400">CGPA / 10</p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-3xl p-8 transition hover:border-cyan-500/40 md:p-10">
              <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-medium text-cyan-300">2019 – 2021</span>
                    <span className="rounded-full border border-slate-700/80 bg-slate-900/60 px-4 py-1.5 text-xs font-medium text-slate-400">Intermediate</span>
                  </div>
                  <h3 className="mt-6 text-2xl font-bold text-white sm:text-3xl">Intermediate</h3>
                  <p className="mt-3 text-lg font-medium text-cyan-400/90">SR Junior College</p>
                  <p className="mt-3 text-sm text-slate-400">Mathematics, Physics &amp; Chemistry (MPC)</p>
                </div>
                <div className="shrink-0 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 text-left md:min-w-[160px] md:text-center">
                  <p className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-4xl font-extrabold text-transparent">95.6%</p>
                  <p className="mt-2 text-xs font-medium text-slate-400">Percentage</p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-3xl p-8 transition hover:border-violet-500/40 md:p-10">
              <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-300">2019</span>
                    <span className="rounded-full border border-slate-700/80 bg-slate-900/60 px-4 py-1.5 text-xs font-medium text-slate-400">SSC</span>
                  </div>
                  <h3 className="mt-6 text-2xl font-bold text-white sm:text-3xl">Secondary School Certificate</h3>
                  <p className="mt-3 text-lg font-medium text-violet-400/90">Abhyudaya High School</p>
                  <p className="mt-3 text-sm text-slate-400">Secondary School Education</p>
                </div>
                <div className="shrink-0 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 text-left md:min-w-[160px] md:text-center">
                  <p className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-4xl font-extrabold text-transparent">92%</p>
                  <p className="mt-2 text-xs font-medium text-slate-400">Percentage</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="relative overflow-hidden border-t border-slate-800/80 bg-slate-950/40 px-6 py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">Featured Projects</p>
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Things I&apos;ve built.</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {([
              { id: "01", category: "AI / LLM", title: "ECE Syllabus AI Chatbot", desc: "An AI-powered assistant designed for ECE students to retrieve syllabus-aligned information and provide focused academic assistance.", img: "/ece-ai-chatbot.png", tags: ["Python", "Streamlit", "Local LLM", "JSON"] },
              { id: "02", category: "Embedded / Robotics", title: "Multimode Robotic System", desc: "A versatile robotic system designed with multiple operating modes, including line following and obstacle avoidance, with applications in automation and surveillance.", img: "/robotic-system.png", tags: ["Arduino", "Ultrasonic Sensor", "IR Sensor", "Motor Driver", "Embedded Systems"] },
              { id: "03", category: "Embedded / IoT", title: "Remote Surveillance System", desc: "A web-controlled robotic surveillance system using ESP32 and ESP32-CAM for remote monitoring, live video streaming, and real-time control through a mobile device.", img: "/remote-surveillance.png", tags: ["ESP32", "ESP32-CAM", "IoT", "HTTP", "WebSockets"] },
              { id: "04", category: "Web Development", title: "Product Landing Page", desc: "A responsive product landing page focused on clean UI, structured layouts, responsive design, and a polished user experience.", img: "/product-landing.png", tags: ["HTML5", "CSS3", "JavaScript", "Responsive Design"] },
              {
                id: "05",
                category: "Full-Stack Web",
                title: "SmartHire – Smart Recruitment Management System",
                desc: "A full-stack recruitment platform that connects candidates and recruiters. Recruiters can post and manage job openings, while candidates can explore jobs, apply, upload resumes, and track application status.",
                img: "/smarthire-preview.png",
                tags: ["Python", "Flask", "MySQL", "SQLAlchemy", "HTML", "CSS", "JavaScript"],
                liveUrl: "https://smarthire-production-d97152e7.up.railway.app/",
                repoUrl: "https://github.com/udayreddy-86/SmartHire",
              },
            ] satisfies ProjectCardData[]).map((p) => (
              <article key={p.id} className="glass-card group overflow-hidden rounded-3xl transition-all duration-500 hover:-translate-y-2 hover:border-cyan-500/40 hover:shadow-2xl">
                <div className="relative h-60 overflow-hidden border-b border-slate-800/80 bg-slate-900">
                  <Image src={p.img} alt={p.title} width={800} height={450} className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-80" />
                  <span className="absolute left-4 top-4 rounded-xl border border-white/10 bg-slate-950/70 px-3 py-1.5 font-mono text-xs font-semibold text-white">{p.id}</span>
                  <span className="absolute right-4 top-4 rounded-full border border-cyan-400/30 bg-cyan-950/70 px-3.5 py-1.5 text-xs font-medium text-cyan-300">{p.category}</span>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-white transition group-hover:text-cyan-300">{p.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-slate-400">{p.desc}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full border border-slate-800 bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-slate-400">{t}</span>
                    ))}
                  </div>
                  {p.liveUrl && p.repoUrl ? (
                    <div className="mt-8 flex flex-col gap-3 min-[400px]:flex-row">
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-3 text-sm font-semibold text-slate-950 shadow-md shadow-cyan-500/15 transition hover:-translate-y-0.5 hover:brightness-110"
                      >
                        Live Demo <ArrowUpRight size={16} />
                      </a>
                      <a
                        href={p.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-3 text-sm font-medium text-slate-200 transition hover:-translate-y-0.5 hover:border-cyan-500/50 hover:text-cyan-300"
                      >
                        <FaGithub size={16} /> GitHub <ArrowUpRight size={16} />
                      </a>
                    </div>
                  ) : (
                    <div className="mt-8">
                      <a href={p.id === "01" ? "https://github.com/udayreddy-86/ECE-AI-Chatbot" : "https://github.com/udayreddy-86"} className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-cyan-400">
                        View on GitHub <ArrowUpRight size={16} />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="relative overflow-hidden border-t border-slate-800/80 bg-slate-950/20 px-6 pt-28 pb-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">Certifications</p>
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Continuous learning.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="glass-card group rounded-3xl p-8 transition hover:-translate-y-1.5 hover:border-cyan-500/40">
              <p className="text-xs font-bold uppercase tracking-wider text-cyan-400">IBM</p>
              <h3 className="mt-2 text-xl font-bold text-white">Introduction to Software Engineering</h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Foundational concepts in software engineering, development practices, and modern software development workflows.
              </p>
              <div className="mt-6 border-t border-slate-800/80 pt-5">
                <a href="/ibm-software-engineering.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-cyan-400">
                  View Certificate <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            <div className="glass-card group rounded-3xl p-8 transition hover:-translate-y-1.5 hover:border-violet-500/40">
              <p className="text-xs font-bold uppercase tracking-wider text-violet-400">Programming</p>
              <h3 className="mt-2 text-xl font-bold text-white">Programming in Java</h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Demonstrated foundational knowledge of Java programming, object-oriented concepts, and core programming principles.
              </p>
              <div className="mt-6 border-t border-slate-800/80 pt-5">
                <a href="/java-programming.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-violet-400">
                  View Certificate <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative border-t border-slate-800/80 bg-slate-950/60 px-6 py-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-14 md:grid-cols-2">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">Contact</p>
              <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Let&apos;s build something useful.</h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
                I am open to entry-level software development, AI, and technology opportunities.
              </p>
              <div className="mt-10 space-y-4">
                <button
                  onClick={() => setModalOpen(true)}
                  className="group flex w-full items-center gap-4 rounded-2xl border border-transparent p-3 text-left transition hover:border-slate-800 hover:bg-slate-900/60"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-400 transition group-hover:border-cyan-500/50 group-hover:text-cyan-400">
                    <Mail size={18} />
                  </span>
                  <div>
                    <span className="block text-xs font-medium uppercase tracking-wider text-slate-500">Email</span>
                    <span className="mt-0.5 block text-slate-200 group-hover:text-white">nalimelaudayreddy@gmail.com</span>
                  </div>
                </button>
                <a
                  href="https://www.linkedin.com/in/uday-reddy86/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-transparent p-3 transition hover:border-slate-800 hover:bg-slate-900/60"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-400 transition group-hover:border-cyan-500/50 group-hover:text-cyan-400">
                    <FaLinkedinIn size={18} />
                  </span>
                  <div>
                    <span className="block text-xs font-medium uppercase tracking-wider text-slate-500">LinkedIn</span>
                    <span className="mt-0.5 block text-slate-200 group-hover:text-white">Connect with me</span>
                  </div>
                </a>
                <a
                  href="https://github.com/udayreddy-86"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-transparent p-3 transition hover:border-slate-800 hover:bg-slate-900/60"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-400 transition group-hover:border-cyan-500/50 group-hover:text-cyan-400">
                    <FaGithub size={18} />
                  </span>
                  <div>
                    <span className="block text-xs font-medium uppercase tracking-wider text-slate-500">GitHub</span>
                    <span className="mt-0.5 block text-slate-200 group-hover:text-white">View my projects</span>
                  </div>
                </a>
              </div>
            </div>

            <div className="glass-card flex flex-col justify-between rounded-3xl p-8 md:p-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-cyan-400">Get in touch</p>
                <h3 className="mt-3 text-2xl font-bold text-white">Have an opportunity?</h3>
                <p className="mt-4 leading-relaxed text-slate-400">
                  I would be happy to connect and discuss software development, artificial intelligence, or web projects.
                </p>
              </div>

              <div className="mt-8 space-y-3.5">
                <button
                  onClick={() => setModalOpen(true)}
                  className="group flex w-full items-center justify-between rounded-2xl border border-slate-700/80 bg-slate-900/80 px-5 py-4 text-sm font-medium text-slate-200 shadow-sm transition hover:border-cyan-500/50 hover:bg-slate-800 hover:text-white"
                >
                  <span className="inline-flex items-center gap-3">
                    <Mail size={18} className="text-cyan-400" />
                    Send me a message
                  </span>
                  <ArrowUpRight size={17} />
                </button>

                <a
                  href="https://www.linkedin.com/in/uday-reddy86/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-slate-700/80 bg-slate-900/80 px-5 py-4 text-sm font-medium text-slate-200 shadow-sm transition hover:border-cyan-500/50 hover:bg-slate-800 hover:text-white"
                >
                  <span className="inline-flex items-center gap-3">
                    <FaLinkedinIn size={18} className="text-cyan-400" />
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
      <footer className="border-t border-slate-800/80 bg-slate-950 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Nalimela Uday Reddy. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="https://github.com/udayreddy-86" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400">GitHub</a>
            <a href="https://www.linkedin.com/in/uday-reddy86/" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400">LinkedIn</a>
            <a href="https://leetcode.com/u/Uday_Reddy86/" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400">LeetCode</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
