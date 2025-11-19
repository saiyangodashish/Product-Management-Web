import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import AIChat from './components/AIChat';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="min-h-screen relative text-slate-900 selection:bg-purple-200 selection:text-purple-900">
      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        
        {/* Contact Section */}
        <section id="contact" className="py-24 px-4 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-3xl font-bold mb-6 text-slate-900">Ready to build something amazing?</h2>
            <p className="text-slate-600 mb-8">
              I'm currently open to new opportunities. Whether you have a question or just want to say hi, 
              I'll try my best to get back to you!
            </p>
            <a 
              href="mailto:hello@example.com"
              className="inline-flex h-12 animate-shimmer items-center justify-center rounded-md border border-slate-800 bg-[linear-gradient(110deg,#1e293b,45%,#334155,55%,#1e293b)] bg-[length:200%_100%] px-6 font-medium text-white transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50"
            >
              Get In Touch
            </a>
          </motion.div>
        </section>
        
        <footer className="py-8 text-center text-slate-500 text-sm border-t border-slate-200 bg-white/50 backdrop-blur-sm">
          <p>© {new Date().getFullYear()} Ashish Kumar. Built with React, Tailwind & Gemini.</p>
        </footer>
      </main>

      <AIChat />
    </div>
  );
}

export default App;