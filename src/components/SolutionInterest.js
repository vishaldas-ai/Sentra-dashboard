import React, { useState, useEffect } from 'react';
import { supabase } from '../../supabase.js';

function SolutionInterest() {
  const [solutionsInterest, setSolutionsInterest] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSolutionsInterest();
  }, []);

  const fetchSolutionsInterest = async () => {
    const { data, error } = await supabase
      .from('solutions_interest')
      .select(`
        *,
        leads(full_name, company_name)
      `)
      .order('viewed_at', { ascending: false });

    if (error) {
      console.error('Error fetching solutions interest:', error);
    } else {
      setSolutionsInterest(data);
    }
    setLoading(false);
  };

  // Group by solution name
  const groupedBySolution = solutionsInterest.reduce((acc, item) => {
    const solution = item.solution_name;
    if (!acc[solution]) {
      acc[solution] = [];
    }
    acc[solution].push(item);
    return acc;
  }, {});

  if (loading) return <div className="p-8">Loading solution interest data...</div>;

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6">Solution Interest Tracking</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(groupedBySolution).map(([solution, interests]) => (
          <div key={solution} className="bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-semibold mb-4">{solution}</h3>
            <div className="text-2xl font-bold text-green-600 mb-2">
              {interests.length} views
            </div>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {interests.slice(0, 10).map((interest) => (
                <div key={interest.id} className="text-sm border-b pb-1">
                  <div className="font-medium">{interest.leads?.full_name}</div>
                  <div className="text-gray-600">{interest.leads?.company_name}</div>
                  <div className="text-gray-400 text-xs">
                    {new Date(interest.viewed_at).toLocaleDateString()}
                  </div>
                </div>
              ))}
              {interests.length > 10 && (
                <div className="text-sm text-gray-500">
                  ...and {interests.length - 10} more
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      {Object.keys(groupedBySolution).length === 0 && (
        <div className="text-center text-gray-500 mt-8">
          No solution interest data available yet.
        </div>
      )}
    </div>
  );
}

export default SolutionInterest;