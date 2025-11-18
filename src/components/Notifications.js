import React, { useState, useEffect } from 'react';
import { supabase } from '../../supabase.js';

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    generateNotifications();
  }, []);

  const generateNotifications = async () => {
    setLoading(true);

    // Get leads that need attention
    const { data: leads, error } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching leads for notifications:', error);
      setLoading(false);
      return;
    }

    const now = new Date();
    const alerts = [];

    leads.forEach(lead => {
      const createdAt = new Date(lead.created_at);
      const daysSinceCreation = Math.floor((now - createdAt) / (1000 * 60 * 60 * 24));

      // New lead alert (created in last 24 hours)
      if (daysSinceCreation <= 1) {
        alerts.push({
          id: `new-${lead.id}`,
          type: 'new_lead',
          priority: 'high',
          title: 'New Lead Received',
          message: `${lead.full_name} from ${lead.company_name || 'Unknown Company'} submitted a ${lead.type_of_inquiry} inquiry`,
          lead: lead,
          timestamp: createdAt
        });
      }

      // Idle lead alert (no activity for 7+ days)
      if (daysSinceCreation >= 7 && lead.stage === 'New Lead') {
        alerts.push({
          id: `idle-${lead.id}`,
          type: 'idle_lead',
          priority: 'medium',
          title: 'Lead Needs Attention',
          message: `${lead.full_name} has been idle for ${daysSinceCreation} days in ${lead.stage} stage`,
          lead: lead,
          timestamp: createdAt
        });
      }

      // High-value lead alert (based on lead score or company size - simplified)
      if (lead.lead_score >= 80) {
        alerts.push({
          id: `high-value-${lead.id}`,
          type: 'high_value',
          priority: 'high',
          title: 'High-Value Lead',
          message: `${lead.full_name} has a high lead score of ${lead.lead_score}`,
          lead: lead,
          timestamp: createdAt
        });
      }
    });

    // Sort by priority and timestamp
    alerts.sort((a, b) => {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
      if (priorityDiff !== 0) return priorityDiff;
      return b.timestamp - a.timestamp;
    });

    setNotifications(alerts);
    setLoading(false);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'border-red-500 bg-red-50';
      case 'medium': return 'border-yellow-500 bg-yellow-50';
      case 'low': return 'border-blue-500 bg-blue-50';
      default: return 'border-gray-500 bg-gray-50';
    }
  };

  const getPriorityIcon = (type) => {
    switch (type) {
      case 'new_lead': return '🆕';
      case 'idle_lead': return '⏰';
      case 'high_value': return '⭐';
      default: return '📢';
    }
  };

  if (loading) return <div className="p-8">Loading notifications...</div>;

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6">Notifications & Alerts</h2>

      <div className="mb-6">
        <div className="flex space-x-4">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-red-500 rounded mr-2"></div>
            <span className="text-sm">High Priority</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-yellow-500 rounded mr-2"></div>
            <span className="text-sm">Medium Priority</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-blue-500 rounded mr-2"></div>
            <span className="text-sm">Low Priority</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`border-l-4 p-4 rounded-r-lg shadow ${getPriorityColor(notification.priority)}`}
          >
            <div className="flex items-start">
              <span className="text-2xl mr-3">{getPriorityIcon(notification.type)}</span>
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{notification.title}</h3>
                <p className="text-gray-700 mb-2">{notification.message}</p>
                <div className="text-sm text-gray-500">
                  Lead: {notification.lead.full_name} • {notification.lead.company_name || 'No Company'} • {notification.lead.type_of_inquiry}
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  {notification.timestamp.toLocaleString()}
                </div>
              </div>
              <div className="ml-4">
                <button className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600">
                  View Lead
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {notifications.length === 0 && (
        <div className="text-center text-gray-500 mt-8">
          No notifications at this time. All leads are being handled appropriately.
        </div>
      )}
    </div>
  );
}

export default Notifications;