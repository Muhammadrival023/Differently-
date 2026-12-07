import React, { useState } from 'react';
import { ArrowLeft, FolderKanban, Plus, X } from 'lucide-react';
import { Project } from '../types';

interface ProjectsViewProps {
  projects: Project[];
  onAddProject: (project: Omit<Project, 'id'>) => void;
  onBack: () => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({ projects, onAddProject, onBack }) => {
  const [name, setName] = useState('');
  const [color, setColor] = useState('#E68A3E');
  const [summary, setSummary] = useState('');
  const [details, setDetails] = useState('');

  const colors = ['#E68A3E', '#4A90E2', '#50E3C2', '#F5A623', '#BD10E0', '#7ED321', '#B8E986', '#E94F64'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddProject({ name: name.trim(), color, summary, details });
    setName('');
    setSummary('');
    setDetails('');
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 flex flex-col min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#9E9289] hover:text-[#F5EFEA] bg-[#261F1B] hover:bg-[#342C27] px-4 py-2 rounded-xl transition-colors border border-[#3A302A]"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali
        </button>
        <h1 className="text-xl font-bold text-[#F5EFEA]">Manajemen Proyek</h1>
      </div>

      <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl p-6 mb-8 shadow-xl">
        <h3 className="text-sm font-semibold text-[#F5EFEA] mb-4 flex items-center gap-2">
          <FolderKanban className="w-4 h-4 text-[#E68A3E]" /> Buat Proyek Baru
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama Proyek..."
              className="bg-[#1A1512] border border-[#3A302A] rounded-xl px-4 py-3 text-sm text-[#F5EFEA] placeholder-[#9E9289] focus:outline-hidden focus:border-[#E68A3E]"
            />
            <div className="flex items-center gap-2 px-2">
              <span className="text-xs text-[#9E9289]">Warna:</span>
              <div className="flex items-center gap-1.5">
                {colors.map(c => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    className={`w-6 h-6 rounded-full transition-transform ${color === c ? 'scale-125 ring-2 ring-white' : ''}`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          </div>
          <input
            type="text"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Ringkasan singkat proyek..."
            className="w-full bg-[#1A1512] border border-[#3A302A] rounded-xl px-4 py-3 text-sm text-[#F5EFEA] placeholder-[#9E9289] focus:outline-hidden focus:border-[#E68A3E]"
          />
          <textarea
            rows={3}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Detail & petunjuk pelaksanaan..."
            className="w-full bg-[#1A1512] border border-[#3A302A] rounded-xl p-4 text-sm text-[#F5EFEA] placeholder-[#9E9289] focus:outline-hidden focus:border-[#E68A3E]"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-6 py-3 bg-gradient-to-r from-[#E68A3E] to-[#C26820] text-white text-xs font-semibold rounded-xl shadow-md hover:from-[#F2994A]"
            >
              Simpan Proyek
            </button>
          </div>
        </form>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {projects.map(proj => (
          <div key={proj.id} className="bg-[#261F1B] border border-[#3A302A] rounded-2xl p-5 shadow-lg">
            <div className="flex items-center gap-3 mb-2">
              <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: proj.color }}></span>
              <h4 className="text-base font-bold text-[#F5EFEA]">{proj.name}</h4>
            </div>
            <p className="text-xs text-[#9E9289] mb-3">{proj.summary}</p>
            <p className="text-xs text-[#F5EFEA]/80 italic">{proj.details}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
