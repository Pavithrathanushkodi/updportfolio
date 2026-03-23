/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Briefcase, 
  GraduationCap, 
  Code2, 
  ArrowUpRight,
  Globe
} from 'lucide-react';
import profile from "./assets/profile.jpeg";
const SKILLS = ['React JS', 'Node JS', 'JavaScript', 'MySQL'];

const EXPERIENCE = [
  {
    company: 'Althario IT Company',
    location: 'Business Bay, Dubai',
    role: 'Project Manager',
    period: 'Present',
    description: 'Leading IT projects and strategic partnerships.',
  },
  {
    company: 'WinWin Wireless Mobile Shop',
    location: 'Gold Souk, Dubai',
    role: 'Website & Accounts Software Management',
    period: 'Present',
    description: 'Managing digital presence, e-commerce operations, and ongoing accounts software project.',
  },
  {
    company: 'Subsel Tech Solution Pvt Ltd',
    location: 'India',
    role: 'Frontend Developer',
    period: '2024 - 2025',
    description: 'Developed responsive web applications using modern frontend technologies.',
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-ink font-sans selection:bg-accent selection:text-white">
      {/* Navigation */}
      <nav className="max-w-5xl mx-auto px-6 py-8 flex justify-between items-center">
        <div className="w-10 h-10 bg-[#FF6321] rounded-full flex items-center justify-center text-white font-bold text-sm tracking-tighter">
          PT
        </div>
        <div className="flex gap-6 text-sm font-medium">
          <a href="#work" className="hover:text-accent transition-colors">Experience</a>
          <a href="#about" className="hover:text-accent transition-colors">About</a>
          <a href="#contact" className="hover:text-accent transition-colors text-accent">Contact</a>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 pb-24">
        {/* Hero Section */}
        <section className="py-20 md:py-32 border-b border-border">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row gap-12 items-center"
          >
            <div className="flex-1">
              <span className="text-accent font-medium tracking-[0.2em] text-sm uppercase mb-6 block">Based in Dubai, UAE</span>
              <h1 className="serif text-7xl md:text-9xl font-bold leading-none tracking-tighter mb-6">
                Pavithra T.
              </h1>
              <h2 className="text-xl md:text-2xl text-muted font-medium mb-10">
                Frontend Developer <span className="text-accent italic">& Project Manager</span>
              </h2>
              <div className="flex flex-col md:flex-row gap-8 md:items-center justify-between">
                <p className="max-w-lg text-lg text-muted leading-relaxed">
                  Currently managing IT projects at Althario and digital operations at <span className="text-ink font-medium">WinWin Wireless</span>. Bridging technical expertise with strategic management.
                </p>
              </div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="w-64 h-80 md:w-80 md:h-[28rem] shrink-0 rounded-[3rem] overflow-hidden border border-border shadow-2xl relative group"
            >
              <img 
  src={profile} 
  alt="Pavithra T"
  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
/>
              <div className="absolute inset-0 bg-accent/10 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            </motion.div>
          </motion.div>
        </section>

        {/* Experience Section */}
        <section id="work" className="py-24 border-b border-border">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <h2 className="serif text-5xl font-light sticky top-8">Experience</h2>
            </div>
            <div className="lg:col-span-8 space-y-16">
              {EXPERIENCE.map((exp, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start mb-4 gap-2">
                    <div>
                      <h3 className="text-2xl font-medium mb-1 group-hover:text-accent transition-colors">{exp.role}</h3>
                      <p className="text-muted flex items-center gap-2 flex-wrap">
                        {exp.company} <span className="text-border hidden sm:inline">•</span> {exp.location}
                      </p>
                    </div>
                    <span className="text-sm font-medium text-muted">{exp.period}</span>
                  </div>
                  <p className="text-muted leading-relaxed mb-6 max-w-xl">
                    {exp.description}
                  </p>
                  <div className="h-px w-full bg-border group-hover:bg-accent transition-colors duration-500" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills & Education */}
        <section id="about" className="py-24 border-b border-border">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h2 className="serif text-4xl font-light mb-12">Expertise</h2>
              <div className="grid grid-cols-2 gap-4">
                {SKILLS.map((skill) => (
                  <div key={skill} className="p-6 bg-surface border border-border rounded-2xl hover:border-accent transition-all group">
                    <Code2 className="w-5 h-5 mb-4 text-accent group-hover:scale-110 transition-transform" />
                    <span className="font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="serif text-4xl font-light mb-12">Education</h2>
              <div className="p-8 bg-accent text-white rounded-3xl relative overflow-hidden">
                <GraduationCap className="absolute -right-4 -bottom-4 w-32 h-32 opacity-10" />
                <span className="text-xs font-medium uppercase tracking-widest opacity-80 mb-2 block">B.Tech IT • 2023</span>
                <h3 className="text-2xl font-medium mb-4">Hindusthan Institute of Technology</h3>
                <p className="text-sm opacity-90 leading-relaxed mb-6">
                  Completed degree with a CGPA of 8.90 in Coimbatore, India.
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur rounded-full text-sm">
                  <MapPin className="w-3 h-3" /> Coimbatore, India
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24">
          <div className="bg-ink text-bg rounded-[2rem] p-12 md:p-20 text-center relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="serif text-5xl md:text-7xl font-light mb-8">Let's build <br />something unique.</h2>
              <div className="flex flex-wrap justify-center gap-6 mb-12">
                <a href="mailto:2001tpavithra@gmail.com" className="flex items-center gap-3 px-6 py-3 bg-white/5 hover:bg-white/10 rounded-full transition-all">
                  <Mail className="w-4 h-4" /> 2001tpavithra@gmail.com
                </a>
                <a href="tel:0545073501" className="flex items-center gap-3 px-6 py-3 bg-white/5 hover:bg-white/10 rounded-full transition-all">
                  <Phone className="w-4 h-4" /> 0545073501
                </a>
              </div>
              <div className="flex justify-center gap-8 text-sm font-medium opacity-60">
                <span className="flex items-center gap-2"><Globe className="w-4 h-4" /> Deira, Dubai</span>
                <span>© 2026 Pavithra</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="max-w-5xl mx-auto px-6 py-12 border-t border-border flex justify-between items-center text-xs text-muted uppercase tracking-widest">
        <span>Designed for Impact</span>
        <div className="flex gap-6">
          <a href="https://www.linkedin.com/in/tpavithra01" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">LinkedIn</a>
          <a href="https://github.com/Pavithrathanushkodi" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">GitHub</a>
        </div>
      </footer>
    </div>
  );
}
