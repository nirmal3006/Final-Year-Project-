import React from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  ExternalLink, 
  Play, 
  FileText, 
  Users, 
  Heart,
  ChevronRight,
  GraduationCap
} from 'lucide-react';

const Resources = () => {
  const articles = [
    { title: "Understanding Sound Repetitions", tag: "Basics", time: "5 min read" },
    { title: "The Role of Anxiety in Speech Fluency", tag: "Psychology", time: "8 min read" },
    { title: "Effective Exercises for Home Therapy", tag: "Therapy", time: "12 min read" },
    { title: "Advancements in AI Speech analysis", tag: "Technology", time: "6 min read" },
  ];

  return (
    <div className="p-8 space-y-12 max-w-6xl mx-auto">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold tracking-tight">Support & <span className="gradient-text">Learning</span></h2>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
          Access a curated library of resources for speech therapists and individuals looking to understand and manage stuttering.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Resource Card 1 */}
        <div className="glass-card group p-8 rounded-[2rem] border border-white/5 hover:border-primary-500/20 transition-all cursor-pointer">
          <div className="bg-primary-500/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary-500/20 transition-all">
            <BookOpen className="w-7 h-7 text-primary-400" />
          </div>
          <h3 className="text-xl font-bold mb-3">Knowledge Base</h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-6">
            Detailed documentation on disfluency types, detection methodologies, and scientific research citations.
          </p>
          <div className="flex items-center gap-2 text-primary-400 text-xs font-bold uppercase tracking-widest">
            Explore Papers <ChevronRight className="w-4 h-4" />
          </div>
        </div>

        {/* Resource Card 2 */}
        <div className="glass-card group p-8 rounded-[2rem] border border-white/5 hover:border-indigo-500/20 transition-all cursor-pointer">
          <div className="bg-indigo-500/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-500/20 transition-all">
            <Users className="w-7 h-7 text-indigo-400" />
          </div>
          <h3 className="text-xl font-bold mb-3">Community Hub</h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-6">
            Connect with speech language pathologists and others on the journey to improved fluency.
          </p>
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-widest">
            Join Forum <ChevronRight className="w-4 h-4" />
          </div>
        </div>

        {/* Resource Card 3 */}
        <div className="glass-card group p-8 rounded-[2rem] border border-white/5 hover:border-emerald-500/20 transition-all cursor-pointer">
          <div className="bg-emerald-500/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-500/20 transition-all">
            <Heart className="w-7 h-7 text-emerald-400" />
          </div>
          <h3 className="text-xl font-bold mb-3">Therapy Tools</h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-6">
            Interactive speech pacing tools and guided exercises recommended by certified experts.
          </p>
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-widest">
            Open Suite <ChevronRight className="w-4 h-4" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Featured Video */}
        <div className="lg:col-span-12 glass-card p-1 rounded-[2.5rem] bg-gradient-to-br from-slate-900 to-slate-950 border border-white/5 overflow-hidden">
          <div className="aspect-video w-full bg-slate-900 flex items-center justify-center relative group cursor-pointer">
            <div className="absolute inset-0 bg-primary-600/5 group-hover:bg-primary-600/10 transition-all"></div>
            <div className="z-10 bg-white p-6 rounded-full shadow-2xl scale-100 group-hover:scale-110 transition-all transform duration-500">
              <Play className="w-8 h-8 text-black fill-current ml-1" />
            </div>
            <div className="absolute bottom-8 left-8">
              <span className="bg-primary-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-white mb-2 inline-block">Featured</span>
              <h3 className="text-2xl font-bold text-white">How AI is Transforming Speech Therapy</h3>
            </div>
          </div>
        </div>

        {/* Article Feed */}
        <div className="lg:col-span-8 space-y-4">
          <h3 className="text-lg font-bold mb-2 flex items-center gap-3">
             <FileText className="w-5 h-5 text-slate-500" />
             Latest Articles
          </h3>
          {articles.map((item, idx) => (
            <motion.div 
               whileHover={{ x: 10 }}
               key={idx} 
               className="flex items-center justify-between p-5 bg-slate-900/30 hover:bg-slate-900/60 rounded-2xl border border-white/5 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="bg-slate-800 p-3 rounded-xl">
                  <BookOpen className="w-5 h-5 text-slate-400" />
                </div>
                <div>
                   <span className="text-[10px] font-bold text-primary-400 uppercase tracking-widest">{item.tag}</span>
                   <p className="font-semibold text-sm mt-0.5">{item.title}</p>
                </div>
              </div>
              <span className="text-xs text-slate-500">{item.time}</span>
            </motion.div>
          ))}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-card p-8 rounded-3xl bg-indigo-600/10 border border-indigo-500/20">
            <GraduationCap className="w-8 h-8 text-indigo-400 mb-4" />
            <h3 className="text-lg font-bold mb-2">Certification Program</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Are you a speech language pathologist? Get certified in using AI-driven diagnostic tools.
            </p>
            <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-bold transition-all">
               Start Learning Today
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resources;
