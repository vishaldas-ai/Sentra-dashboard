import React, { useState, useEffect } from 'react';
import { supabase } from '../../supabase.js';

const stages = ['New Lead', 'Contacted', 'Qualified', 'Technical Discussion', 'Proposal Sent', 'Negotiation', 'Closed – Won', 'Closed – Lost'];

function SalesPipeline({ onLeadSelect }) {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching leads:', error);
    } else {
      setLeads(data);
    }
    setLoading(false);
  };

  const updateLeadStage = async (leadId, newStage) => {
    const { error } = await supabase
      .from('leads')
      .update({ stage: newStage })
      .eq('id', leadId);

    if (error) {
      console.error('Error updating lead stage:', error);
    } else {
      setLeads(leads.map(lead => lead.id === leadId ? { ...lead, stage: newStage } : lead));
    }
  };

  const getLeadsByStage = (stage) => leads.filter(lead => lead.stage === stage);

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6">Sales Pipeline</h2>
      <div className="flex space-x-4 overflow-x-auto">
        {stages.map((stage) => (
          <div key={stage} className="flex-shrink-0 w-80">
            <h3 className="text-lg font-semibold mb-4 bg-gray-100 p-2 rounded">{stage}</h3>
            <div className="space-y-2">
              {getLeadsByStage(stage).map((lead) => (
                <div
                  key={lead.id}
                  className="bg-white p-4 rounded shadow cursor-move hover:bg-gray-50"
                  draggable
                  onClick={() => onLeadSelect(lead)}
                  onDragStart={(e) => e.dataTransfer.setData('text/plain', lead.id)}
                  onDrop={(e) => {
                    e.preventDefault();
                    const draggedId = e.dataTransfer.getData('text/plain');
                    if (draggedId !== lead.id) {
                      updateLeadStage(draggedId, stage);
                    }
                  }}
                  onDragOver={(e) => e.preventDefault()}
                >
                  <h4 className="font-semibold text-blue-600 hover:text-blue-800">{lead.full_name}</h4>
                  <p className="text-sm text-gray-600">{lead.company_name}</p>
                  <p className="text-sm text-gray-600">{lead.email}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SalesPipeline;