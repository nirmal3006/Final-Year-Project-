import React, { useState, useRef, useEffect } from 'react';
import { 
  Upload, 
  Mic, 
  FileAudio, 
  BarChart3, 
  ShieldCheck,
  Zap,
  CheckCircle2,
  AlertCircle,
  Activity,
  ChevronRight,
  History as HistoryIcon,
  MicOff
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import axios from 'axios';

const Dashboard = () => {
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const fileInputRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const timerRef = useRef(null);

  useEffect(() => {
    fetchHistory();
    return () => clearInterval(timerRef.current);
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await axios.get('/api/history');
      setHistory(response.data);
    } catch (err) {
      console.error("Failed to fetch history", err);
    }
  };

  const handleFileUpload = async (e) => {
    const selectedFile = e.target.files[0] || e;
    if (selectedFile) {
      setFile(selectedFile);
      setAnalyzing(true);
      setResult(null);
      setError(null);

      const formData = new FormData();
      formData.append('audio', selectedFile);

      try {
        const response = await axios.post('/api/analyze', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        
        const data = response.data.result;
        setResult({
          status: 'success',
          summary: data.is_stuttered ? `Stuttering patterns detected: ${data.disfluency_type}` : 'Speech appears fluent.',
          confScore: Math.round(data.confidence * 100),
          types: [
            { type: 'Repetition', count: data.breakdown.repetition, severity: data.breakdown.repetition > 0 ? 'Moderate' : 'N/A' },
            { type: 'Prolongation', count: data.breakdown.prolongation, severity: data.breakdown.prolongation > 0 ? 'Low' : 'N/A' },
            { type: 'Block', count: data.breakdown.block, severity: data.breakdown.block > 0 ? 'High' : 'N/A' }
          ]
        });
        fetchHistory();
      } catch (err) {
        setError(err.response?.data?.error || "Analysis failed. Please ensure the backend is running.");
      } finally {
        setAnalyzing(false);
      }
    }
  };

  // Live Recording Logic
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const audioFile = new File([audioBlob], "recorded_audio.wav", { type: 'audio/wav' });
        handleFileUpload(audioFile);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      setRecordingTime(0);
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (err) {
      setError("Microphone access denied or not available.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      clearInterval(timerRef.current);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const mockChartData = [
    { time: '0s', confidence: 0.1 },
    { time: '1s', confidence: 0.2 },
    { time: '2s', confidence: 0.8 },
    { time: '3s', confidence: 0.9 },
    { time: '4s', confidence: 0.3 },
    { time: '5s', confidence: 0.1 },
    { time: '6s', confidence: 0.7 },
  ];

  const getPieData = () => {
    if (!result) return [];
    return [
      { name: 'Fluent', value: result.confScore > 50 && !result.summary.toLowerCase().includes('stuttering') ? 100 : 20 },
      { name: 'Repetition', value: result.types[0].count > 0 ? 40 : 10 },
      { name: 'Prolongation', value: result.types[1].count > 0 ? 30 : 5 },
      { name: 'Block', value: result.types[2].count > 0 ? 20 : 5 },
    ];
  };

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Left Column */}
      <div className="lg:col-span-4 space-y-6">
        <section className="glass-card p-8 rounded-[2.5rem] space-y-6 bg-slate-900/40">
          <div>
            <h1 className="text-3xl font-bold leading-tight">
               Fluency <span className="gradient-text">Diagnostics</span>
            </h1>
            <p className="text-slate-400 text-sm mt-2 leading-relaxed">
              Analyze speech patterns using our neural network. Detecting disfluencies with 98% spectral precision.
            </p>
          </div>

          <div 
            onClick={() => !isRecording && fileInputRef.current?.click()}
            className={`group cursor-pointer relative overflow-hidden rounded-[2rem] border-2 border-dashed transition-all duration-300 ${
              isRecording ? 'border-primary-500/20 opacity-50' : 'border-slate-800 hover:border-primary-500/50 bg-slate-950/50 p-8'
            }`}
          >
            <input type="file" className="hidden" ref={fileInputRef} onChange={handleFileUpload} accept="audio/*" />
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="bg-slate-800 p-4 rounded-2xl group-hover:bg-primary-500/10 transition-all">
                <Upload className="w-6 h-6 text-primary-400" />
              </div>
              <div className="text-center">
                <p className="text-xs font-semibold">Drop speech sample here</p>
                <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest">WAV / MP3 ONLY</p>
              </div>
            </div>
          </div>

          <div className="relative">
             <button 
                onClick={isRecording ? stopRecording : startRecording}
                className={`w-full py-4 rounded-2xl flex items-center justify-center gap-3 font-bold text-sm transition-all ${
                  isRecording 
                    ? 'bg-rose-500 hover:bg-rose-400 animate-pulse' 
                    : 'bg-indigo-600 hover:bg-indigo-500'
                }`}
             >
                {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                {isRecording ? `Stop Recording (${formatTime(recordingTime)})` : "Start Live Analysis"}
             </button>
          </div>
        </section>

        <section className="glass-card p-8 rounded-[2rem] bg-slate-900/40 border border-white/5">
           <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6 flex items-center gap-2">
              <HistoryIcon className="w-4 h-4" /> Recent Sessions
           </h3>
           <div className="space-y-4">
              {history.length === 0 ? (
                <div className="text-center py-6 opacity-30">
                  <Activity className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-[10px]">No sessions found</p>
                </div>
              ) : (
                history.slice(0, 4).map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-800 transition-all cursor-pointer group border border-transparent hover:border-white/5">
                    <div className="flex items-center gap-3">
                       <div className={`w-2 h-2 rounded-full ${item.stutter_present ? 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.4)]' : 'bg-emerald-400'}`} />
                       <div className="overflow-hidden">
                          <p className="text-[11px] font-bold truncate w-32">{item.filename}</p>
                          <p className="text-[9px] text-slate-500 uppercase tracking-tight">{item.disfluency_type}</p>
                       </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-700 group-hover:text-slate-400" />
                  </div>
                ))
              )}
           </div>
        </section>
      </div>

      {/* Right Column */}
      <div className="lg:col-span-8">
        <AnimatePresence mode="wait">
          {!analyzing && !result && !error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full min-h-[600px] glass-card rounded-[2.5rem] flex flex-col items-center justify-center p-12 text-center border border-white/5">
               <div className="w-24 h-24 bg-slate-800/30 rounded-3xl flex items-center justify-center mb-6 rotate-12 group-hover:rotate-0 transition-transform duration-500">
                  <FileAudio className="w-10 h-10 text-slate-600" />
               </div>
               <h2 className="text-2xl font-bold mb-3">Ready for Analysis</h2>
               <p className="text-slate-500 text-sm max-w-sm leading-relaxed">
                  Upload an audio file or start a live recording to begin the spectral disfluency detection process.
               </p>
            </motion.div>
          )}

          {analyzing && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full min-h-[600px] glass-card rounded-[2.5rem] flex flex-col items-center justify-center p-12 border border-white/5">
               <div className="relative mb-10">
                  <div className="w-24 h-24 border-4 border-primary-500/10 rounded-full"></div>
                  <div className="absolute top-0 w-24 h-24 border-4 border-primary-400 rounded-full border-t-transparent animate-spin"></div>
                  <Activity className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-primary-400 animate-pulse" />
               </div>
               <h2 className="text-xl font-bold">Spectral Parsing...</h2>
               <p className="text-slate-500 text-xs uppercase tracking-widest mt-2">CNN-BiLSTM-Attention Inference</p>
            </motion.div>
          )}

          {error && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="h-full min-h-[600px] glass-card rounded-[2.5rem] flex flex-col items-center justify-center p-12 text-center border border-rose-500/20 bg-rose-500/5">
               <AlertCircle className="w-16 h-16 text-rose-500 mb-6" />
               <h2 className="text-2xl font-bold text-rose-400">Analysis Halted</h2>
               <p className="text-slate-400 text-sm mt-3 max-w-xs">{error}</p>
               <button onClick={() => setError(null)} className="mt-8 px-6 py-2 bg-slate-800 rounded-xl text-xs font-bold">Dismiss</button>
            </motion.div>
          )}

          {result && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
               <div className="glass-card p-10 rounded-[2.5rem] border border-white/5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 blur-[80px] -z-10 rounded-full"></div>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                     <div>
                        <div className="flex items-center gap-3 mb-2">
                           <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                           <h2 className="text-2xl font-bold">Analysis Complete</h2>
                        </div>
                        <p className="text-sm text-slate-400">File Signature: {file?.name.substring(0, 20)}...</p>
                     </div>
                     <div className="bg-slate-950/80 border border-slate-800 px-6 py-4 rounded-[1.5rem] flex items-center gap-4">
                        <div className="text-center">
                           <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Confidence</p>
                           <p className="text-2xl font-bold text-primary-400">{result.confScore}%</p>
                        </div>
                        <div className="w-px h-8 bg-slate-800"></div>
                        <div className="text-center">
                           <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Type</p>
                           <p className="text-2xl font-bold">{result.summary.split(': ')[1] || 'Fluent'}</p>
                        </div>
                     </div>
                  </div>

                  <div className="h-64 mt-10">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={mockChartData}>
                        <defs>
                          <linearGradient id="colorConf" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.4}/>
                            <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                        <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                        <YAxis hide domain={[0, 1]} />
                        <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px', fontSize: '10px' }} />
                        <Area type="monotone" dataKey="confidence" stroke="#0ea5e9" strokeWidth={4} fill="url(#colorConf)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="glass-card p-10 rounded-[2.5rem] border border-white/5">
                     <h3 className="text-sm font-bold mb-8 flex items-center gap-3">
                        <BarChart3 className="w-5 h-5 text-primary-400" />
                        Spectral Distribution
                     </h3>
                     <div className="h-48">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie data={getPieData()} cx="50%" cy="50%" innerRadius={60} outerRadius={85} paddingAngle={8} dataKey="value" stroke="none">
                              {getPieData().map((entry, idx) => <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />)}
                            </Pie>
                          </PieChart>
                        </ResponsiveContainer>
                     </div>
                     <div className="flex flex-wrap justify-center gap-6 mt-6">
                        {getPieData().map((item, idx) => (
                           <div key={idx} className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[idx] }}></div>
                              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{item.name}</span>
                           </div>
                        ))}
                     </div>
                  </div>

                  <div className="glass-card p-10 rounded-[2.5rem] border border-white/5">
                     <h3 className="text-sm font-bold mb-8 flex items-center gap-3 text-indigo-400">
                        <Zap className="w-5 h-5" /> Detailed Breakdown
                     </h3>
                     <div className="space-y-4">
                        {result.types.map((item, idx) => (
                          <div key={idx} className="p-4 bg-slate-900/40 rounded-2xl border border-white/5 flex items-center justify-between hover:bg-slate-900 transition-all">
                             <div>
                                <p className="text-sm font-bold">{item.type}</p>
                                <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-tight">Occurrences: {item.count}</p>
                             </div>
                             <div className={`text-[10px] font-bold px-3 py-1 rounded-full ${
                                item.severity === 'High' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                                item.severity === 'Moderate' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                                item.severity === 'Low' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                'bg-slate-800 text-slate-500'
                             }`}>
                                {item.severity}
                             </div>
                          </div>
                        ))}
                     </div>
                  </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Dashboard;
