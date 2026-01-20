
import React, { useState } from 'react';

const Toolkit: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'Exercises' | 'Affirmations' | 'Resources'>('Exercises');
  const [currentAffirmation, setCurrentAffirmation] = useState(0);

  const affirmations = [
    "Rest is productive and necessary.",
    "I am capable of handling whatever today brings.",
    "My peace is a priority.",
    "I am growing through what I am going through.",
    "I deserve to feel calm and at ease."
  ];

  const exercises = [
    { title: '4-7-8 Breathing', time: '5 mins', difficulty: 'Beginner', icon: 'fa-wind', color: 'text-blue-500' },
    { title: 'Progressive Muscle Relaxation', time: '10 mins', difficulty: 'Intermediate', icon: 'fa-user-check', color: 'text-green-500' },
    { title: 'Loving-Kindness Meditation', time: '8 mins', difficulty: 'All Levels', icon: 'fa-heart', color: 'text-red-500' },
    { title: 'Box Breathing', time: '4 mins', difficulty: 'Beginner', icon: 'fa-square', color: 'text-purple-500' },
    { title: '5-Minute Energy Boost', time: '5 mins', difficulty: 'Active', icon: 'fa-bolt', color: 'text-yellow-500' },
  ];

  return (
    <div className="pt-24 pb-12 px-6 min-h-screen bg-[#FAF9F6]">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#2F4F4F]">Wellness Toolkit</h1>
          <p className="text-[#2F4F4F]/60 max-w-xl mx-auto">Discover practical tools for calm, clarity, and inner resilience.</p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center">
          <div className="bg-white/80 backdrop-blur-md p-1.5 rounded-2xl flex gap-1 border border-[#2F4F4F]/5 shadow-sm">
            {(['Exercises', 'Affirmations', 'Resources'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  activeTab === tab 
                    ? 'bg-[#2F4F4F] text-white shadow-lg' 
                    : 'text-[#2F4F4F]/40 hover:text-[#2F4F4F]/70 hover:bg-gray-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="animate-[fadeIn_0.5s_ease-out]">
          {activeTab === 'Exercises' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {exercises.map((ex, i) => (
                <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-[#2F4F4F]/5 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group">
                  <div className={`w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${ex.color}`}>
                    <i className={`fa-solid ${ex.icon} text-2xl`}></i>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{ex.title}</h3>
                  <div className="flex gap-4 mb-6">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-[#2F4F4F]/40 px-3 py-1 bg-gray-100 rounded-full">
                      {ex.time}
                    </span>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-[#2F4F4F]/40 px-3 py-1 bg-gray-100 rounded-full">
                      {ex.difficulty}
                    </span>
                  </div>
                  <button className="w-full py-4 bg-[#8FB9A8] text-white font-bold rounded-2xl group-hover:bg-[#2F4F4F] transition-colors">
                    Start Exercise
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'Affirmations' && (
            <div className="max-w-3xl mx-auto space-y-12">
              <div className="bg-white p-16 rounded-[3rem] border border-[#2F4F4F]/5 shadow-2xl text-center space-y-12 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-32 h-32 bg-[#8FB9A8]/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#C9DAD6]/20 rounded-full blur-3xl"></div>
                
                <i className="fa-solid fa-quote-left text-5xl text-[#8FB9A8]/20"></i>
                <h2 className="text-3xl md:text-4xl font-serif font-bold italic text-[#2F4F4F] leading-relaxed">
                  {affirmations[currentAffirmation]}
                </h2>
                
                <div className="flex justify-center gap-4">
                  <button 
                    onClick={() => setCurrentAffirmation((prev) => (prev === 0 ? affirmations.length - 1 : prev - 1))}
                    className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center hover:bg-[#8FB9A8] hover:text-white transition-all shadow-sm"
                  >
                    <i className="fa-solid fa-chevron-left"></i>
                  </button>
                  <button 
                    onClick={() => setCurrentAffirmation((prev) => (prev === affirmations.length - 1 ? 0 : prev + 1))}
                    className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center hover:bg-[#8FB9A8] hover:text-white transition-all shadow-sm"
                  >
                    <i className="fa-solid fa-chevron-right"></i>
                  </button>
                </div>

                <div className="flex justify-center gap-6 pt-8">
                    <button className="text-xs font-bold uppercase tracking-widest text-[#2F4F4F]/40 hover:text-[#8FB9A8] transition-colors">
                        <i className="fa-regular fa-bookmark mr-2"></i> Save
                    </button>
                    <button className="text-xs font-bold uppercase tracking-widest text-[#2F4F4F]/40 hover:text-[#8FB9A8] transition-colors">
                        <i className="fa-solid fa-share mr-2"></i> Share
                    </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Resources' && (
            <div className="grid md:grid-cols-2 gap-8">
              {[
                { title: 'The Science of Sleep', type: 'Article', icon: 'fa-book-open', color: 'bg-indigo-50 text-indigo-500' },
                { title: 'Guided Morning Flow', type: 'Audio Guide', icon: 'fa-headphones', color: 'bg-orange-50 text-orange-500' },
                { title: 'Navigating Anxiety at Work', type: 'Video', icon: 'fa-video', color: 'bg-red-50 text-red-500' },
                { title: 'Healthy Habits Handbook', type: 'E-Book', icon: 'fa-file-pdf', color: 'bg-emerald-50 text-emerald-500' },
              ].map((res, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-[#2F4F4F]/5 shadow-sm flex items-center gap-6 group hover:shadow-lg transition-all">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 text-2xl ${res.color}`}>
                    <i className={`fa-solid ${res.icon}`}></i>
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] uppercase tracking-widest font-bold opacity-30 mb-1">{res.type}</p>
                    <h4 className="text-lg font-bold text-[#2F4F4F] group-hover:text-[#8FB9A8] transition-colors">{res.title}</h4>
                  </div>
                  <button className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center hover:bg-[#2F4F4F] hover:text-white transition-all">
                    <i className="fa-solid fa-arrow-right"></i>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Achievement Banner */}
        <div className="bg-[#2F4F4F] rounded-[3rem] p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 text-center md:text-left">
            <h3 className="text-2xl font-serif font-bold">Your Wellness Journey</h3>
            <p className="text-white/60">You've completed 56 exercises so far. You're doing amazing!</p>
            <div className="flex gap-4 justify-center md:justify-start">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-[#7BC8A4]" title="First Steps">
                <i className="fa-solid fa-seedling"></i>
              </div>
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-[#FFD700]" title="Consistent Practice">
                <i className="fa-solid fa-medal"></i>
              </div>
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-white/20 grayscale" title="Mindful Master (Locked)">
                <i className="fa-solid fa-crown"></i>
              </div>
            </div>
          </div>
          
          {/* Centered Progress Circle */}
          <div className="relative w-48 h-48 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90 absolute inset-0">
              <circle 
                cx="50%" 
                cy="50%" 
                r="70" 
                stroke="currentColor" 
                strokeWidth="10" 
                fill="transparent" 
                className="text-white/10" 
              />
              <circle 
                cx="50%" 
                cy="50%" 
                r="70" 
                stroke="currentColor" 
                strokeWidth="10" 
                fill="transparent" 
                strokeDasharray="440" 
                strokeDashoffset={440 - (440 * 56) / 100} 
                strokeLinecap="round"
                className="text-[#8FB9A8]" 
              />
            </svg>
            <div className="z-10 flex flex-col items-center justify-center text-center">
              <span className="text-4xl font-bold leading-none">56%</span>
              <span className="text-[10px] uppercase tracking-widest opacity-40 mt-1">Monthly Goal</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Toolkit;
