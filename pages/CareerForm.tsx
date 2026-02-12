
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CareerFormData, UserLanguage } from '../types';

const CareerForm: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<CareerFormData>({
    currentClass: '10th',
    stream: '',
    interests: [],
    budget: 'Medium',
    location: 'Urban',
    language: UserLanguage.ENGLISH,
    timeline: 'Long-term Study',
    skills: '',
    isConfused: false,
  });

  const [interestInput, setInterestInput] = useState('');

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const addInterest = () => {
    if (interestInput.trim() && !formData.interests.includes(interestInput.trim())) {
      setFormData({ ...formData, interests: [...formData.interests, interestInput.trim()] });
      setInterestInput('');
    }
  };

  const removeInterest = (val: string) => {
    setFormData({ ...formData, interests: formData.interests.filter(i => i !== val) });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // In a real app, we'd call the backend here.
    // For this prototype, we'll store in sessionStorage and navigate.
    sessionStorage.setItem('lastFormData', JSON.stringify(formData));
    navigate('/results');
  };

  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        <div className="bg-indigo-600 h-2 transition-all" style={{ width: `${(step / 4) * 100}%` }}></div>
        <div className="p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Tell us about yourself</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {step === 1 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-indigo-600">Education Basics</h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Current Education Level</label>
                  <select 
                    value={formData.currentClass}
                    onChange={(e) => setFormData({...formData, currentClass: e.target.value})}
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  >
                    <option>10th</option>
                    <option>11th</option>
                    <option>12th</option>
                    <option>Diploma</option>
                    <option>Degree</option>
                    <option>Dropout</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Current/Planned Stream</label>
                  <input 
                    type="text"
                    placeholder="e.g. Science, Commerce, Arts, Engineering..."
                    value={formData.stream}
                    onChange={(e) => setFormData({...formData, stream: e.target.value})}
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
                <div className="flex items-center gap-2 p-3 bg-indigo-50 rounded-lg">
                  <input 
                    type="checkbox"
                    id="confused"
                    checked={formData.isConfused}
                    onChange={(e) => setFormData({...formData, isConfused: e.target.checked})}
                    className="w-5 h-5 accent-indigo-600"
                  />
                  <label htmlFor="confused" className="text-sm font-medium text-indigo-900 cursor-pointer">
                    I am confused about my career (Confusion Mode)
                  </label>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-indigo-600">Interests & Preferences</h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">What are you interested in?</label>
                  <div className="flex gap-2">
                    <input 
                      type="text"
                      placeholder="e.g. Technology, Teaching, Art..."
                      value={interestInput}
                      onChange={(e) => setInterestInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addInterest())}
                      className="flex-grow p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                    <button type="button" onClick={addInterest} className="bg-indigo-600 text-white px-4 py-2 rounded-lg">Add</button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {formData.interests.map(item => (
                      <span key={item} className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                        {item}
                        <button type="button" onClick={() => removeInterest(item)} className="font-bold text-lg hover:text-indigo-900">&times;</button>
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Financial Budget for Education</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Low', 'Medium', 'High'].map(b => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setFormData({...formData, budget: b as any})}
                        className={`p-3 rounded-lg border transition-colors ${formData.budget === b ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'}`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-indigo-600">Environment & Language</h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Current Location Type</label>
                  <div className="flex gap-4">
                    {['Rural', 'Urban'].map(l => (
                      <button
                        key={l}
                        type="button"
                        onClick={() => setFormData({...formData, location: l as any})}
                        className={`flex-1 p-3 rounded-lg border ${formData.location === l ? 'bg-indigo-600 text-white' : 'bg-white'}`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Language for Roadmap</label>
                  <select 
                    value={formData.language}
                    onChange={(e) => setFormData({...formData, language: e.target.value as UserLanguage})}
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  >
                    <option value={UserLanguage.ENGLISH}>English</option>
                    <option value={UserLanguage.HINDI}>Hindi</option>
                    <option value={UserLanguage.TELUGU}>Telugu</option>
                  </select>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-indigo-600">Career Timeline</h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Timeline Goal</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Early Job', 'Long-term Study'].map(t => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setFormData({...formData, timeline: t as any})}
                        className={`p-3 rounded-lg border ${formData.timeline === t ? 'bg-indigo-600 text-white' : 'bg-white'}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mention any existing skills or hobbies</label>
                  <textarea 
                    rows={4}
                    placeholder="e.g. Good at math, love drawing, can use computers, play sports..."
                    value={formData.skills}
                    onChange={(e) => setFormData({...formData, skills: e.target.value})}
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
              </div>
            )}

            <div className="pt-6 flex justify-between border-t border-gray-100">
              {step > 1 && (
                <button 
                  type="button" 
                  onClick={prevStep}
                  className="px-6 py-3 text-gray-600 font-semibold hover:bg-gray-100 rounded-lg transition"
                >
                  Back
                </button>
              )}
              {step < 4 ? (
                <button 
                  type="button" 
                  onClick={nextStep}
                  disabled={step === 2 && formData.interests.length === 0}
                  className="ml-auto bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:bg-gray-300"
                >
                  Next Step
                </button>
              ) : (
                <button 
                  type="submit"
                  disabled={loading}
                  className="ml-auto bg-green-600 text-white px-10 py-3 rounded-lg font-bold hover:bg-green-700 transition disabled:bg-green-300"
                >
                  {loading ? 'Generating...' : 'Generate Roadmap ✨'}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CareerForm;
