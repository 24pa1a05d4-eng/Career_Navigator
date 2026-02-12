
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const [savedPlans, setSavedPlans] = useState<any[]>([]);

  useEffect(() => {
    const plans = JSON.parse(localStorage.getItem('savedRoadmaps') || '[]');
    setSavedPlans(plans);
  }, []);

  const deletePlan = (id: number) => {
    const updated = savedPlans.filter(p => p.id !== id);
    setSavedPlans(updated);
    localStorage.setItem('savedRoadmaps', JSON.stringify(updated));
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Your Career Dashboard</h1>
          <p className="text-gray-500">Welcome back! Here are your saved career paths.</p>
        </div>
        <Link to="/generate" className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-indigo-700 transition shadow-md">
          Generate New Plan
        </Link>
      </div>

      {savedPlans.length === 0 ? (
        <div className="bg-white border-2 border-dashed border-gray-200 rounded-2xl p-20 text-center">
          <div className="text-6xl mb-6 text-gray-200">📂</div>
          <h3 className="text-xl font-bold text-gray-600 mb-2">No roadmaps saved yet</h3>
          <p className="text-gray-400 mb-8">Generate your first AI-powered career roadmap to see it here.</p>
          <Link to="/generate" className="text-indigo-600 font-bold hover:underline">Get started now &rarr;</Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedPlans.map(plan => (
            <div key={plan.id} className="bg-white rounded-xl shadow-sm border hover:shadow-md transition">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-bold text-gray-400 uppercase">{plan.date}</span>
                  <button onClick={() => deletePlan(plan.id)} className="text-gray-400 hover:text-red-500">&times;</button>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.data.paths[0].path_name}</h3>
                <p className="text-gray-500 text-sm mb-6 line-clamp-2">{plan.data.paths[0].description}</p>
                <div className="flex justify-between items-center">
                   <button 
                    onClick={() => {
                        sessionStorage.setItem('lastFormData', JSON.stringify({ language: 'English' })); // mock
                        // For a real app, we'd store the full response and re-render the Results page
                        alert('In a full app, this would open the detailed view of this specific roadmap.');
                    }}
                    className="text-indigo-600 font-bold text-sm hover:underline"
                   >
                     View Details
                   </button>
                   <span className="bg-indigo-50 text-indigo-600 px-2 py-1 rounded text-xs font-bold">
                     {plan.data.paths.length} Paths
                   </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-16 grid md:grid-cols-2 gap-8">
        <div className="bg-indigo-900 text-white p-8 rounded-2xl">
          <h3 className="text-2xl font-bold mb-4">Quick Tip 💡</h3>
          <p className="text-indigo-100 mb-6">Changing your "Budget" in the generator can reveal government-funded scholarship programs you might have missed!</p>
          <Link to="/generate" className="bg-white text-indigo-900 px-6 py-2 rounded-lg font-bold">Try Different Settings</Link>
        </div>
        <div className="bg-gray-100 p-8 rounded-2xl border">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Confusion Mode</h3>
          <p className="text-gray-600 mb-6">If you're really not sure what to do, select the "Confusion Mode" in the form. The AI will provide more diverse options and extra clarity.</p>
          <Link to="/generate" className="text-indigo-600 font-bold">Launch Multi-Step Form &rarr;</Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
