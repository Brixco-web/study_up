import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCw, BookOpen, Lightbulb, Code } from 'lucide-react';
import { generateRandomConcept, type Concept } from '../services/gemini';
import { cn } from '../lib/utils';

const CATEGORIES = [
  "Networking",
  "Operating Systems",
  "Data Structures",
  "Algorithms",
  "Databases",
  "Software Engineering",
  "Cybersecurity",
  "Artificial Intelligence"
];

export function ConceptCard() {
  const [concept, setConcept] = useState<Concept | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0]);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const newConcept = await generateRandomConcept(selectedCategory);
      setConcept(newConcept);
    } catch (error) {
      console.error("Error generating concept:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <div className="flex flex-wrap gap-2 justify-center">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={cn(
              "px-3 py-1.5 rounded-full text-xs font-medium transition-all border",
              selectedCategory === cat
                ? "bg-black text-white border-black"
                : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="relative min-h-[400px]">
        <AnimatePresence mode="wait">
          {concept ? (
            <motion.div
              key={concept.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white border border-zinc-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-1 block">
                    {concept.category}
                  </span>
                  <h2 className="text-3xl font-bold tracking-tight text-zinc-900">{concept.title}</h2>
                </div>
                <BookOpen className="text-zinc-300 w-6 h-6" />
              </div>

              <p className="text-zinc-600 leading-relaxed mb-8 text-lg italic font-serif">
                "{concept.definition}"
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-zinc-900 font-semibold text-sm uppercase tracking-wider">
                    <Lightbulb className="w-4 h-4 text-amber-500" />
                    Key Points
                  </div>
                  <ul className="space-y-2">
                    {concept.keyPoints.map((point, i) => (
                      <li key={i} className="flex gap-3 text-sm text-zinc-600">
                        <span className="text-zinc-300 font-mono">0{i + 1}</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-zinc-900 font-semibold text-sm uppercase tracking-wider">
                    <Code className="w-4 h-4 text-indigo-500" />
                    Example
                  </div>
                  <div className="bg-zinc-50 rounded-lg p-4 text-sm font-mono text-zinc-700 border border-zinc-100">
                    {concept.example}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-zinc-100 flex justify-end">
                <a
                  href={`https://www.google.com/search?q=${encodeURIComponent(concept.title + " " + concept.category + " computer science")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-black transition-colors group"
                >
                  Deep Search on Google
                  <RefreshCw className="w-3 h-3 rotate-45 group-hover:rotate-90 transition-transform" />
                </a>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-[400px] flex flex-col items-center justify-center border-2 border-dashed border-zinc-200 rounded-2xl text-zinc-400"
            >
              <BookOpen className="w-12 h-12 mb-4 opacity-20" />
              <p className="text-sm">Select a category and generate a concept</p>
            </motion.div>
          )}
        </AnimatePresence>

        {loading && (
          <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center rounded-2xl z-10">
            <RefreshCw className="w-8 h-8 animate-spin text-zinc-900" />
          </div>
        )}
      </div>

      <div className="flex justify-center">
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="group flex items-center gap-2 bg-zinc-900 text-white px-8 py-4 rounded-full font-semibold hover:bg-black transition-all active:scale-95 disabled:opacity-50"
        >
          <RefreshCw className={cn("w-5 h-5", loading && "animate-spin")} />
          Generate Random Concept
        </button>
      </div>
    </div>
  );
}
