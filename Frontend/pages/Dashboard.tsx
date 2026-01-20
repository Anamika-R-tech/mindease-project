
import React, { useState } from 'react';
import { Page, MoodEntry } from '../types';

interface DashboardProps {
  userName: string;
  addMood: (entry: Omit<MoodEntry, 'id'>) => void;
  navigate: (page: Page) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ userName, addMood, navigate }) => {
  const [selectedMood, setSelectedMood] = useState<MoodEntry['mood'] | null>(null);
  const [note, setNote] = useState('');

  const moods: { label: MoodEntry['mood']; icon: string; color: string }[] = [
    { label: 'Happy', icon: '😊', color: 'bg-[#7BC8A4]' },
    { label: 'Sad', icon: '😔', color: 'bg-[#8FB9A8]' },
    { label: 'Stressed', icon: '😣', color: 'bg-[#C9DAD6]' },
    { label: 'Tired', icon: '😴', color: 'bg-[#A0AEC0]' },
  ];

  const handleLogMood = () => {
    if (selectedMood) {
      addMood({
        date: new Date().toISOString().split('T')[0],
        mood: selectedMood,
        note: note,
      });
      setSelectedMood(null);
      setNote('');
      alert('Mood logged successfully!');
    }
  };

  return (
    <div className="pt-24 pb-12 px-6 min-h-screen bg-[#1E2D2F] text-white">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-serif font-bold">Good Afternoon, {userName}</h1>
            <p className="text-[#7BC8A4] font-medium flex items-center gap-2">
              <i className="fa-solid fa-circle-check text-xs"></i>
              Your feelings are valid and important.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 p-4 rounded-3xl">
            <div className="w-12 h-12 rounded-full border-2 border-[#7BC8A4] flex items-center justify-center">
              <span className="font-bold text-[#7BC8A4]">7</span>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-white/40">Daily Streak</p>
              <p className="text-sm font-bold">7-Day Consistency</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content: Mood Tracking */}
          <div className="lg:col-span-2 space-y-8">
            <div className="dark-glass rounded-[2.5rem] p-8 md:p-12 space-y-10">
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-serif">How are you feeling today?</h2>
                <p className="text-white/40 text-sm">Tap on an icon to capture your current state</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {moods.map((m) => (
                  <button
                    key={m.label}
                    onClick={() => setSelectedMood(m.label)}
                    className={`flex flex-col items-center gap-4 p-6 rounded-3xl transition-all duration-300 border ${
                      selectedMood === m.label 
                        ? 'bg-white/10 border-[#7BC8A4] scale-105 shadow-lg shadow-[#7BC8A4]/10' 
                        : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20'
                    }`}
                  >
                    <span className="text-5xl">{m.icon}</span>
                    <span className="font-medium text-sm">{m.label}</span>
                  </button>
                ))}
              </div>

              {selectedMood && (
                <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
                  <div className="space-y-3">
                    <label className="text-sm font-bold uppercase tracking-widest text-white/40 ml-1">Would you like to add a note?</label>
                    <textarea
                      value={note}
                      onChange={(e) => setNote(e.target.value.slice(0, 500))}
                      placeholder="Write your thoughts here..."
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 h-32 focus:border-[#7BC8A4] focus:ring-4 focus:ring-[#7BC8A4]/10 outline-none transition-all resize-none"
                    ></textarea>
                    <div className="text-right text-[10px] text-white/30 uppercase tracking-widest">
                      {note.length} / 500 characters
                    </div>
                  </div>
                  <button
                    onClick={handleLogMood}
                    className="w-full py-5 bg-[#7BC8A4] text-[#1E2D2F] font-bold rounded-2xl shadow-xl shadow-[#7BC8A4]/20 hover:-translate-y-1 transition-all active:scale-95"
                  >
                    Log My Mood
                  </button>
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'AI Support Chat', icon: 'fa-comments', page: 'chat' as Page, color: 'text-blue-400' },
                { title: 'Breathing Tool', icon: 'fa-wind', page: 'toolkit' as Page, color: 'text-green-400' },
                { title: 'View History', icon: 'fa-clock-rotate-left', page: 'history' as Page, color: 'text-purple-400' },
              ].map((action, i) => (
                <button
                  key={i}
                  onClick={() => navigate(action.page)}
                  className="flex flex-col items-center justify-center p-8 bg-white/5 border border-white/5 rounded-[2rem] hover:bg-white/10 hover:border-white/20 transition-all group"
                >
                  <i className={`fa-solid ${action.icon} text-3xl mb-4 ${action.color} group-hover:scale-110 transition-transform`}></i>
                  <span className="text-sm font-bold uppercase tracking-widest opacity-60 group-hover:opacity-100">{action.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Sidebar Insights */}
          <div className="space-y-8">
            <div className="dark-glass rounded-[2rem] p-8 space-y-6">
              <h3 className="font-serif text-xl border-b border-white/10 pb-4">Personal Insight</h3>
              <div className="space-y-4">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <p className="text-[#7BC8A4] text-sm font-bold mb-1 italic">"Positive pattern detected"</p>
                  <p className="text-xs text-white/60 leading-relaxed">You've recorded more 'Happy' days recently compared to last week. Keep it up!</p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <p className="text-orange-300 text-sm font-bold mb-1 italic">"Observation"</p>
                  <p className="text-xs text-white/60 leading-relaxed">Stress peaks usually happen mid-week. Consider a 5-min meditation on Wednesdays.</p>
                </div>
              </div>
            </div>

            <div className="relative rounded-[2rem] overflow-hidden group">
                <img src="https://picsum.photos/seed/mind/400/300" alt="Mindfulness" className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E2D2F] to-transparent p-6 flex flex-col justify-end">
                    <p className="text-xs uppercase tracking-widest text-[#7BC8A4] mb-1">Weekly Tip</p>
                    <h4 className="font-bold text-lg">The Power of Soft Light</h4>
                    <p className="text-xs text-white/60">Spending time in natural light for 20 mins can boost your mood significantly.</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
