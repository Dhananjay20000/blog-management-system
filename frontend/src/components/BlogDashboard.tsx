import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { PenTool, Eye, FolderPlus, CheckCircle, AlertTriangle, FileText, List, EyeOff } from 'lucide-react';

interface Blog {
  _id: string;
  title: string;
  slug: string;
  status: string;
  tableOfContents: Array<{ text: string; id: string; level: number }>;
}

export const BlogDashboard: React.FC = () => {
  const { user } = useAuth();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('## Introduction\nStart typing your markdown headers here...\n\n## Setting up Engines\nAdd your technical insights.');
  const [status, setStatus] = useState('Published');
  const [previewMode, setPreviewMode] = useState(true);
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  
  // Fetch all existing blogs on mount
  // Fetch all existing blogs on mount
  const fetchBlogs = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/blogs');
      if (res.data.success) {
        setBlogs(res.data.data);
      }
    } catch (err) {
      console.error("Failed to load blog feed collection.");
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleCreateBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const res = await axios.post('http://localhost:5000/api/blogs', { title, content, status });
      if (res.data.success) {
        setSuccess(`Blog post "${res.data.data.title}" compiled and saved successfully!`);
        setTitle('');
        setContent('## Introduction\n');
        fetchBlogs(); // Refresh feed list
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to dispatch blog payload.');
    }
  };
  // Quick Client-Side Regex Parser to display what the backend ToC will extract
  const parseLocalToC = (text: string) => {
    const headings = [];
    const regex = /^(##|###)\s+(.+)$/gm;
    let match;
    while ((match = regex.exec(text)) !== null) {
      headings.push({ level: match[1].length, text: match[2] });
    }
    return headings;
  };

  const localToC = parseLocalToC(content);

  return (
    <div className="space-y-10">
      {/* Upper Grid Layout: Creator Studio */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <PenTool className="text-emerald-400" size={22} />
            <h2 className="text-xl font-bold">Write a New Blog Post</h2>
          </div>
          <button
            type="button"
            onClick={() => setPreviewMode(!previewMode)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-semibold text-slate-300 transition-colors"
          >
            {previewMode ? <EyeOff size={14} /> : <Eye size={14} />}
            <span>{previewMode ? 'Hide ToC Live Preview' : 'Show ToC Live Preview'}</span>
          </button>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 text-sm rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 mb-4">
            <AlertTriangle size={18} />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="flex items-center gap-2 p-3 text-sm rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-4">
            <CheckCircle size={18} />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleCreateBlog} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Article Title</label>
              <input
                type="text"
                required
                placeholder="e.g., Ultimate Express Performance Architecture Guide"
                className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-colors"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Status Lifecycle</label>
              <select
                className="w-full mt-1 bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="Published">Published (Public Stream)</option>
                <option value="Draft">Draft (Internal Safe-point)</option>
              </select>
            </div>
          </div>

          <div className={`grid grid-cols-1 ${previewMode ? 'md:grid-cols-3' : 'grid-cols-1'} gap-6`}>
            {/* Editor Input Space */}
            <div className="md:col-span-2 space-y-1">
              <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Markdown Editor Body</label>
              <textarea
                required
                rows={10}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-slate-200 font-mono text-sm focus:outline-none focus:border-emerald-500 transition-colors leading-relaxed"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>

            {/* Simulated Live Table of Contents Anchor Stream */}
            {previewMode && (
              <div className="bg-slate-950 rounded-xl border border-slate-800 p-4 h-[240px] md:h-auto overflow-y-auto">
                <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold uppercase tracking-wider border-b border-slate-800 pb-2 mb-3">
                  <List size={14} className="text-emerald-400" />
                  <span>Real-time ToC Index Mapping</span>
                </div>
                {localToC.length === 0 ? (
                  <p className="text-slate-600 text-xs italic mt-4">No headers detected yet. Type lines starting with ## or ### to generate an anchor node tree.</p>
                ) : (
                  <div className="space-y-2">
                    {localToC.map((heading, index) => (
                      <div 
                        key={index} 
                        className={`text-xs font-mono truncate transition-all duration-200 ${
                          heading.level === 3 ? 'pl-4 text-slate-400 border-l border-slate-800' : 'text-emerald-400 font-medium'
                        }`}
                      >
                        {heading.level === 2 ? '📄 ' : '🔹 '}
                        {heading.text}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition-colors shadow-lg"
            >
              <FolderPlus size={18} />
              <span>Compile & Save Article</span>
            </button>
          </div>
        </form>
      </div>

      {/* Lower Feed Section: Active Database Entries */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-4 mb-4">
          <FileText size={20} className="text-emerald-400" />
          <h3 className="text-lg font-bold">Live Published Database Feed ({blogs.length})</h3>
        </div>
        {blogs.length === 0 ? (
          <p className="text-sm text-slate-500 italic py-4">No articles saved to database storage clusters yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {blogs.map((blog) => (
              <div key={blog._id} className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 hover:border-slate-700 transition-all group">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className={`text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded ${
                    blog.status === 'Published' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                  }`}>
                    {blog.status}
                  </span>
                  <span className="text-[10px] text-slate-600 font-mono truncate max-w-[150px]">/{blog.slug}</span>
                </div>
                <h4 className="font-semibold text-sm text-slate-200 group-hover:text-white transition-colors truncate">
                  {blog.title}
                </h4>
                <div className="mt-3 pt-2 border-t border-slate-900/60 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                  <span>ToC Links Saved:</span>
                  <span className="text-emerald-400 bg-emerald-500/5 px-2 py-0.5 rounded border border-emerald-500/10">
                    {blog.tableOfContents?.length || 0} Anchors
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};