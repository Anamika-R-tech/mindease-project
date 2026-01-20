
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
    <div className="pt-24 pb-12 px-6 min-h-screen bg-[#F4FAF8] text-[#2F4F4F]">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-serif font-bold">Good Afternoon, {userName}</h1>
            <p className="text-[#4DA6A6] font-medium flex items-center gap-2">
              <i className="fa-solid fa-circle-check text-xs"></i>
              Your feelings are valid and important.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-white/60 border border-white p-4 rounded-3xl shadow-sm">
            <div className="w-12 h-12 rounded-full border-2 border-[#7BC8A4] flex items-center justify-center">
              <span className="font-bold text-[#7BC8A4]">7</span>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-[#2F4F4F]/40">Daily Streak</p>
              <p className="text-sm font-bold">7-Day Consistency</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content: Mood Tracking */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] border border-white p-8 md:p-12 space-y-10 shadow-sm">
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-serif">How are you feeling today?</h2>
                <p className="text-[#2F4F4F]/40 text-sm">Tap on an icon to capture your current state</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {moods.map((m) => (
                  <button
                    key={m.label}
                    onClick={() => setSelectedMood(m.label)}
                    className={`flex flex-col items-center gap-4 p-6 rounded-3xl transition-all duration-300 border ${
                      selectedMood === m.label 
                        ? 'bg-[#7BC8A4]/10 border-[#7BC8A4] scale-105 shadow-md shadow-[#7BC8A4]/5' 
                        : 'bg-white border-transparent hover:bg-gray-50 hover:border-gray-200'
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
                    <label className="text-sm font-bold uppercase tracking-widest text-[#2F4F4F]/40 ml-1">Would you like to add a note?</label>
                    <textarea
                      value={note}
                      onChange={(e) => setNote(e.target.value.slice(0, 500))}
                      placeholder="Write your thoughts here..."
                      className="w-full bg-white border border-gray-100 rounded-2xl p-6 h-32 focus:border-[#7BC8A4] focus:ring-4 focus:ring-[#7BC8A4]/10 outline-none transition-all resize-none shadow-inner"
                    ></textarea>
                    <div className="text-right text-[10px] text-[#2F4F4F]/30 uppercase tracking-widest">
                      {note.length} / 500 characters
                    </div>
                  </div>
                  <button
                    onClick={handleLogMood}
                    className="w-full py-5 bg-[#7BC8A4] text-white font-bold rounded-2xl shadow-xl shadow-[#7BC8A4]/20 hover:-translate-y-1 transition-all active:scale-95"
                  >
                    Log My Mood
                  </button>
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'AI Support Chat', icon: 'fa-comments', page: 'chat' as Page, color: 'text-blue-500' },
                { title: 'Breathing Tool', icon: 'fa-wind', page: 'toolkit' as Page, color: 'text-green-500' },
                { title: 'View History', icon: 'fa-clock-rotate-left', page: 'history' as Page, color: 'text-purple-500' },
              ].map((action, i) => (
                <button
                  key={i}
                  onClick={() => navigate(action.page)}
                  className="flex flex-col items-center justify-center p-8 bg-white/80 border border-white rounded-[2rem] hover:bg-white hover:shadow-lg transition-all group shadow-sm"
                >
                  <i className={`fa-solid ${action.icon} text-3xl mb-4 ${action.color} group-hover:scale-110 transition-transform`}></i>
                  <span className="text-sm font-bold uppercase tracking-widest text-[#2F4F4F]/60 group-hover:text-[#2F4F4F] transition-colors">{action.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Sidebar Insights */}
          <div className="space-y-8">
            <div className="bg-white/80 backdrop-blur-xl border border-white rounded-[2rem] p-8 space-y-6 shadow-sm">
              <h3 className="font-serif text-xl border-b border-gray-100 pb-4">Personal Insight</h3>
              <div className="space-y-4">
                <div className="p-4 bg-[#7BC8A4]/5 rounded-2xl border border-[#7BC8A4]/10">
                  <p className="text-[#4DA6A6] text-sm font-bold mb-1 italic">"Positive pattern detected"</p>
                  <p className="text-xs text-[#2F4F4F]/60 leading-relaxed">You've recorded more 'Happy' days recently compared to last week. Keep it up!</p>
                </div>
                <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100">
                  <p className="text-orange-400 text-sm font-bold mb-1 italic">"Observation"</p>
                  <p className="text-xs text-[#2F4F4F]/60 leading-relaxed">Stress peaks usually happen mid-week. Consider a 5-min meditation on Wednesdays.</p>
                </div>
              </div>
            </div>

            <div className="relative rounded-[2rem] overflow-hidden group shadow-lg">
                <img src="https://picsum.photos/seed/mind/400/300" alt="Mindfulness" className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/20 to-transparent p-6 flex flex-col justify-end">
                    <p className="text-xs uppercase tracking-widest text-[#4DA6A6] mb-1 font-bold">Weekly Tip</p>
                    <h4 className="font-bold text-lg text-[#2F4F4F]">The Power of Soft Light</h4>
                    <p className="text-xs text-[#2F4F4F]/70">Spending time in natural light for 20 mins can boost your mood significantly.</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
