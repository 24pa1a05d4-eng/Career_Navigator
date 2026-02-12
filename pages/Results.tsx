
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { generateCareerRoadmap } from '../services/geminiService';
import { CareerFormData, AIResponse, CareerPath } from '../types';

const Results: React.FC = () => {
  const navigate = useNavigate();
  const resultsRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<AIResponse | null>(null);
  const [selectedPath, setSelectedPath] = useState<number | null>(null);
  const [filterBudget, setFilterBudget] = useState('All');

  useEffect(() => {
    const fetchData = async () => {
      const stored = sessionStorage.getItem('lastFormData');
      if (!stored) {
        navigate('/generate');
        return;
      }

      try {
        const formData = JSON.parse(stored) as CareerFormData;
        const result = await generateCareerRoadmap(formData);
        setData(result);
        setLoading(false);
      } catch (err) {
        setError('Failed to generate roadmap. Please try again.');
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  const saveToDashboard = () => {
    if (!data) return;
    const existing = JSON.parse(localStorage.getItem('savedRoadmaps') || '[]');
    localStorage.setItem('savedRoadmaps', JSON.stringify([...existing, { 
      id: Date.now(), 
      date: new Date().toLocaleDateString(),
      data 
    }]));
    alert('Roadmap saved to your dashboard!');
  };

  const handleDownloadPDF = async () => {
    if (!resultsRef.current || downloading) return;
    
    setDownloading(true);
    try {
      const element = resultsRef.current;
      
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#f9fafb',
        windowWidth: element.scrollWidth,
        windowHeight: element.scrollHeight
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      // If height is more than A4, we might need multiple pages, 
      // but for a single capture we scale it down to fit width.
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`SmartCareerRoadmap_${Date.now()}.pdf`);
    } catch (err) {
      console.error('PDF Generation Error:', err);
      alert('Could not generate PDF. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto py-32 px-4 text-center">
        <div className="animate-spin text-5xl mb-6 inline-block">⏳</div>
        <h2 className="text-3xl font-bold mb-4">Crafting your custom roadmap...</h2>
        <p className="text-gray-500">Our AI is analyzing thousands of career paths to find your perfect match.</p>
        <div className="mt-10 flex flex-col gap-4 items-center">
            <span className="text-sm bg-indigo-50 text-indigo-600 px-4 py-2 rounded-full border border-indigo-100 animate-pulse">Checking Indian government opportunities...</span>
            <span className="text-sm bg-green-50 text-green-600 px-4 py-2 rounded-full border border-green-100 animate-pulse delay-75">Scanning scholarships...</span>
            <span className="text-sm bg-yellow-50 text-yellow-600 px-4 py-2 rounded-full border border-yellow-100 animate-pulse delay-150">Calculating salary ranges...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto py-20 text-center">
        <p className="text-red-500 text-xl mb-6">{error}</p>
        <button onClick={() => navigate('/generate')} className="bg-indigo-600 text-white px-6 py-2 rounded">Try Again</button>
      </div>
    );
  }

  const filteredPaths = data?.paths.filter(p => 
    filterBudget === 'All' || p.cost_estimate.toLowerCase().includes(filterBudget.toLowerCase())
  ) || [];

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 print:p-0">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 print:hidden">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Career Roadmap Results</h1>
          <p className="text-gray-600 text-lg">Based on your interests and preferences, here are the best paths for you.</p>
        </div>
        <div className="flex gap-4">
          <button onClick={saveToDashboard} className="bg-white border-2 border-indigo-600 text-indigo-600 px-6 py-2 rounded-lg font-semibold hover:bg-indigo-50 transition">Save to Dashboard</button>
          <button 
            onClick={handleDownloadPDF} 
            disabled={downloading}
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition shadow-md disabled:bg-indigo-300"
          >
            {downloading ? 'Preparing PDF...' : 'Download PDF'}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Sidebar Controls */}
        <div className="lg:col-span-3 space-y-6 print:hidden">
          <div className="bg-white p-6 rounded-xl shadow-sm border sticky top-24">
            <h3 className="font-bold text-gray-900 mb-4">Filters</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-500 mb-1">Cost Level</label>
                <select 
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={filterBudget}
                  onChange={(e) => setFilterBudget(e.target.value)}
                >
                  <option>All</option>
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>
            </div>
            <div className="mt-8 p-4 bg-yellow-50 rounded-lg border border-yellow-100">
               <p className="text-xs text-yellow-800 font-medium leading-relaxed">Tip: "Low Cost" roadmaps often highlight government-aided ITIs and Polytechnics.</p>
            </div>
          </div>
        </div>

        {/* Path Cards */}
        <div className="lg:col-span-9 space-y-8" ref={resultsRef}>
          {filteredPaths.length === 0 && <p className="text-center py-20 text-gray-400">No paths matching your filters.</p>}
          
          {filteredPaths.map((path, idx) => (
            <div key={idx} className={`bg-white rounded-2xl shadow-sm border transition-all ${selectedPath === idx ? 'ring-2 ring-indigo-600' : 'hover:border-indigo-200'}`}>
              <div className="p-8">
                <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-900">{path.path_name}</h2>
                    <p className="text-indigo-600 font-medium">Duration: {path.duration}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold">{path.salary_range}</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${path.risk_level.toLowerCase().includes('low') ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'}`}>Risk: {path.risk_level}</span>
                  </div>
                </div>

                <p className="text-gray-600 mb-8 leading-relaxed">{path.description}</p>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                   <div>
                    <h4 className="font-bold text-gray-900 mb-3 border-b pb-1">📚 Required Exams</h4>
                    <ul className="space-y-1">
                      {path.required_exams.map(e => <li key={e} className="text-gray-600 text-sm flex items-center gap-2"><span className="text-indigo-400 font-bold">•</span> {e}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-3 border-b pb-1">🛠️ Skills Needed</h4>
                    <div className="flex flex-wrap gap-2">
                      {path.skills_needed.map(s => <span key={s} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-[11px] font-medium">{s}</span>)}
                    </div>
                  </div>
                </div>

                <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100">
                  <h3 className="font-bold text-indigo-900 mb-4 flex items-center gap-2">
                    <span className="bg-indigo-200 p-1 rounded text-lg">🗺️</span> Roadmap Timeline
                  </h3>
                  <div className="space-y-4 relative before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-indigo-200">
                    {path.roadmap_steps.map((step, sIdx) => (
                      <div key={sIdx} className="pl-8 relative">
                        <div className="absolute left-0 top-1 w-[24px] h-[24px] bg-white border-2 border-indigo-600 rounded-full flex items-center justify-center text-[10px] font-bold text-indigo-600 z-10">{sIdx + 1}</div>
                        <p className="text-gray-800 font-medium text-sm leading-snug">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-orange-50 rounded-lg border border-orange-100">
                    <h5 className="text-[10px] font-bold text-orange-800 uppercase tracking-wider mb-2">Scholarships</h5>
                    <ul className="text-[11px] space-y-1 text-orange-900 leading-tight">
                      {path.scholarships.map(s => <li key={s}>• {s}</li>)}
                    </ul>
                  </div>
                  <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-100">
                    <h5 className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider mb-2">Career Roles</h5>
                    <ul className="text-[11px] space-y-1 text-emerald-900 leading-tight">
                      {path.job_roles.map(j => <li key={j}>• {j}</li>)}
                    </ul>
                  </div>
                  <div className="p-4 bg-gray-100 rounded-lg border border-gray-200">
                    <h5 className="text-[10px] font-bold text-gray-800 uppercase tracking-wider mb-2">Backups</h5>
                    <ul className="text-[11px] space-y-1 text-gray-900 leading-tight">
                      {path.backup_options.map(b => <li key={b}>• {b}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Results;
