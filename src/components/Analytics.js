import React, { useState, useEffect } from 'react';
import { supabase } from '../../supabase.js';

function Analytics() {
  const [analytics, setAnalytics] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    // Fetch total leads
    const { data: leads, error: leadsError } = await supabase
      .from('leads')
      .select('stage, source, type_of_inquiry');

    if (leadsError) {
      console.error('Error fetching analytics:', leadsError);
      setLoading(false);
      return;
    }

    const totalLeads = leads.length;
    const leadsByStage = {};
    const leadsBySource = {};
    const leadsByType = {};

    leads.forEach(lead => {
      leadsByStage[lead.stage] = (leadsByStage[lead.stage] || 0) + 1;
      leadsBySource[lead.source] = (leadsBySource[lead.source] || 0) + 1;
      leadsByType[lead.type_of_inquiry] = (leadsByType[lead.type_of_inquiry] || 0) + 1;
    });

    setAnalytics({
      totalLeads,
      leadsByStage,
      leadsBySource,
      leadsByType,
    });
    setLoading(false);
  };

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6">Analytics Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-2">Total Leads</h3>
          <p className="text-3xl font-bold text-blue-600">{analytics.totalLeads}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-2">Leads by Stage</h3>
          <ul>
            {Object.entries(analytics.leadsByStage).map(([stage, count]) => (
              <li key={stage} className="flex justify-between">
                <span>{stage}:</span>
                <span>{count}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-2">Leads by Source</h3>
          <ul>
            {Object.entries(analytics.leadsBySource).map(([source, count]) => (
              <li key={source} className="flex justify-between">
                <span>{source || 'Unknown'}:</span>
                <span>{count}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-2">Leads by Type</h3>
          <ul>
            {Object.entries(analytics.leadsByType).map(([type, count]) => (
              <li key={type} className="flex justify-between">
                <span>{type}:</span>
                <span>{count}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Analytics;