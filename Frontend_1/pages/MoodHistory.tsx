
import React from 'react';
import { MoodEntry, MoodColor } from '../types';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';

interface MoodHistoryProps {
  moods: MoodEntry[];
}

const MoodHistory: React.FC<MoodHistoryProps> = ({ moods }) => {
  const chartData = moods.slice(0, 7).reverse().map(m => ({
    date: m.date.split('-').slice(1).join('/'),
    level: m.mood === 'Happy' ? 4 : m.mood === 'Stressed' ? 2 : m.mood === 'Sad' ? 1 : 2.5,
    mood: m.mood
  }));

  const moodCounts = moods.reduce((acc, curr) => {
    acc[curr.mood] = (acc[curr.mood] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const barData = Object.entries(moodCounts).map(([name, value]) => ({ name, value }));

  return (
    <div className="pt-24 pb-12 px-6 min-h-screen bg-[#F4FAF8]">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="space-y-2">
          <h1 className="text-4xl font-serif font-bold text-[#2F4F4F]">Your Emotional Journey</h1>
          <p className="text-[#2F4F4F]/60">Reflect on your patterns and celebrate your growth.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Line Chart */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-[#2F4F4F]/5 space-y-6">
            <h3 className="font-serif text-xl font-bold">Mood Fluctuations</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#A0AEC0'}} />
                  <YAxis hide domain={[0, 5]} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                    itemStyle={{ fontWeight: 'bold' }}
                  />
                  <Line type="monotone" dataKey="level" stroke="#7BC8A4" strokeWidth={4} dot={{ r: 6, fill: '#7BC8A4', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-center text-[#2F4F4F]/40 italic">Higher peaks indicate more 'Happy' days</p>
          </div>

          {/* Bar Chart */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-[#2F4F4F]/5 space-y-6">
            <h3 className="font-serif text-xl font-bold">Mood Distribution</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData}>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                  <YAxis hide />
                  <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                    {barData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={MoodColor[entry.name as keyof typeof MoodColor] || '#A0AEC0'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-center text-[#2F4F4F]/40 italic">Frequency of each emotion logged</p>
          </div>
        </div>

        {/* Entries List */}
        <div className="space-y-6">
          <h3 className="font-serif text-2xl font-bold">Past Entries</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {moods.map((m) => (
              <div key={m.id} className="bg-white p-6 rounded-3xl border border-[#2F4F4F]/5 shadow-sm hover:shadow-md transition-shadow group">
                <div className="flex justify-between items-start mb-4">
                  <div className="space-y-1">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#2F4F4F]/30">{new Date(m.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                    <h4 className="font-bold text-lg text-[#2F4F4F]">{m.mood}</h4>
                  </div>
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-white ${MoodColor[m.mood] || 'bg-gray-400'}`}>
                    <i className={`fa-solid ${m.mood === 'Happy' ? 'fa-face-smile' : m.mood === 'Sad' ? 'fa-face-frown' : m.mood === 'Stressed' ? 'fa-face-grimace' : 'fa-face-tired'}`}></i>
                  </div>
                </div>
                <p className="text-sm text-[#2F4F4F]/60 line-clamp-3 italic">
                  "{m.note || 'No notes added for this day.'}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MoodHistory;
