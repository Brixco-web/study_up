import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Cpu, Layers, FileSearch, Github, Terminal } from 'lucide-react';
import { ConceptCard } from './components/ConceptCard';
import { FileAnalyzer } from './components/FileAnalyzer';
import { cn } from './lib/utils';

export default function App() {
  const [activeTab, setActiveTab] = useState<'concepts' | 'analyzer'>('concepts');

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-zinc-900 font-sans selection:bg-zinc-900 selection:text-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-black rounded flex items-center justify-center">
                <Terminal className="text-white w-5 h-5" />
              </div>
              <span className="font-bold tracking-tight text-xl">CS Master</span>
            </div>
            
            <div className="flex bg-zinc-100 p-1 rounded-lg">
              <button
                onClick={() => setActiveTab('concepts')}
                className={cn(
                  "px-4 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2",
                  activeTab === 'concepts' ? "bg-white shadow-sm text-black" : "text-zinc-500 hover:text-zinc-700"
                )}
              >
                <Layers className="w-4 h-4" />
                Concepts
              </button>
              <button
                onClick={() => setActiveTab('analyzer')}
                className={cn(
                  "px-4 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2",
                  activeTab === 'analyzer' ? "bg-white shadow-sm text-black" : "text-zinc-500 hover:text-zinc-700"
                )}
              >
                <FileSearch className="w-4 h-4" />
                Analyzer
              </button>
            </div>

            <div className="hidden sm:flex items-center gap-4">
              <a href="#" className="text-zinc-400 hover:text-zinc-900 transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <header className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-6"
          >
            <Cpu className="w-3 h-3" />
            Powered by Gemini 3.0
          </motion.div>
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tighter text-zinc-900 mb-6">
            Master the Core of <br />
            <span className="text-zinc-400">Computer Science.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-zinc-500 text-lg sm:text-xl leading-relaxed">
            Generate random concepts to sharpen your knowledge or use our AI-powered 
            analyzer to break down complex technical documentation.
          </p>
        </header>

        {/* Content Area */}
        <div className="relative">
          {activeTab === 'concepts' ? (
            <motion.section
              key="concepts"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <ConceptCard />
            </motion.section>
          ) : (
            <motion.section
              key="analyzer"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <FileAnalyzer />
            </motion.section>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 mt-24 py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 opacity-50">
            <Terminal className="w-4 h-4" />
            <span className="text-xs font-mono">CS_MASTER_V1.0.0</span>
          </div>
          <p className="text-zinc-400 text-xs">
            © {new Date().getFullYear()} CS Master. Built for the next generation of engineers.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-xs text-zinc-400 hover:text-zinc-900 transition-colors">Documentation</a>
            <a href="#" className="text-xs text-zinc-400 hover:text-zinc-900 transition-colors">Privacy</a>
            <a href="#" className="text-xs text-zinc-400 hover:text-zinc-900 transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
