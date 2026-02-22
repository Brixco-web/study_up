import React, { useState, useRef } from 'react';
import { Upload, FileText, Loader2, AlertCircle, CheckCircle2, Search } from 'lucide-react';
import Markdown from 'react-markdown';
import { analyzeDocument } from '../services/gemini';
import { cn } from '../lib/utils';

export function FileAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 5 * 1024 * 1024) {
        setError("File size exceeds 5MB limit.");
        return;
      }
      setFile(selectedFile);
      setError(null);
      setAnalysis(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);

    try {
      const text = await file.text();
      if (!text.trim()) {
        throw new Error("The file appears to be empty or unreadable.");
      }
      const result = await analyzeDocument(text);
      setAnalysis(result);
    } catch (err) {
      console.error("Analysis error:", err);
      setError(err instanceof Error ? err.message : "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      <div className="bg-white border border-zinc-200 rounded-2xl p-8 shadow-sm">
        <div className="text-center mb-8">
          <h3 className="text-xl font-bold text-zinc-900 mb-2">Document Intelligence</h3>
          <p className="text-zinc-500 text-sm">Upload a technical paper, notes, or code file for AI-powered analysis.</p>
        </div>

        <div 
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            "border-2 border-dashed rounded-xl p-12 flex flex-col items-center justify-center cursor-pointer transition-all",
            file ? "border-emerald-200 bg-emerald-50/30" : "border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50/50"
          )}
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            onChange={handleFileChange}
            accept=".txt,.md,.js,.ts,.py,.c,.cpp,.java,.json"
          />
          
          {file ? (
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                <FileText className="text-emerald-600 w-6 h-6" />
              </div>
              <p className="text-zinc-900 font-medium">{file.name}</p>
              <p className="text-zinc-400 text-xs mt-1">{(file.size / 1024).toFixed(1)} KB</p>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-zinc-100 rounded-full flex items-center justify-center mb-4">
                <Upload className="text-zinc-400 w-6 h-6" />
              </div>
              <p className="text-zinc-600 font-medium">Click to select or drag and drop</p>
              <p className="text-zinc-400 text-xs mt-1">Supports TXT, MD, and common source files (Max 5MB)</p>
            </div>
          )}
        </div>

        {error && (
          <div className="mt-4 flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg border border-red-100">
            <AlertCircle className="w-4 h-4" />
            {error}
          </div>
        )}

        <div className="mt-6 flex justify-center">
          <button
            onClick={handleUpload}
            disabled={!file || loading}
            className="bg-black text-white px-10 py-3 rounded-full font-semibold hover:bg-zinc-800 transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                Start Analysis
              </>
            )}
          </button>
        </div>
      </div>

      {analysis && (
        <div className="bg-white border border-zinc-200 rounded-2xl p-8 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center gap-2 mb-6 pb-4 border-bottom border-zinc-100">
            <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center">
              <FileText className="text-white w-4 h-4" />
            </div>
            <h4 className="font-bold text-zinc-900">Analysis Results</h4>
          </div>
          
          <div className="prose prose-zinc max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-p:text-zinc-600 prose-li:text-zinc-600">
            <Markdown>{analysis}</Markdown>
          </div>

          <div className="mt-8 pt-6 border-t border-zinc-100 flex justify-center">
            <a
              href={`https://www.google.com/search?q=${encodeURIComponent("deep dive into " + (file?.name || "technical document") + " concepts")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-zinc-100 text-zinc-600 px-6 py-3 rounded-full text-sm font-semibold hover:bg-zinc-200 transition-all"
            >
              <Search className="w-4 h-4" />
              Deep Search Analysis Topics
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
