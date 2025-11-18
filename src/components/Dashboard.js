import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar.js';
import LeadInbox from './LeadInbox.js';
import LeadDetails from './LeadDetails.js';
import SalesPipeline from './SalesPipeline.js';
import Notifications from './Notifications.js';
import ProductInterest from './ProductInterest.js';
import SolutionInterest from './SolutionInterest.js';
import Analytics from './Analytics.js';
import TeamManagement from './TeamManagement.js';
import NewsletterSubscribers from './NewsletterSubscribers.js';
import './src/style.css';

function Dashboard() {
  const [activeTab, setActiveTab] = useState('leads');
  const [selectedLead, setSelectedLead] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const renderContent = () => {
    if (selectedLead) {
      return <LeadDetails lead={selectedLead} onBack={() => setSelectedLead(null)} />;
    }

    switch (activeTab) {
      case 'leads':
        return <LeadInbox onLeadSelect={setSelectedLead} />;
      case 'pipeline':
        return <SalesPipeline onLeadSelect={setSelectedLead} />;
      case 'notifications':
        return <Notifications />;
      case 'products':
        return <ProductInterest />;
      case 'solutions':
        return <SolutionInterest />;
      case 'analytics':
        return <Analytics />;
      case 'team':
        return <TeamManagement />;
      case 'newsletter':
        return <NewsletterSubscribers />;
      default:
        return <LeadInbox onLeadSelect={setSelectedLead} />;
    }
  };

  if (isLoading) {
    return (
      <div className="dashboard-container">
        <div className="loading-screen">
          <div className="loading-spinner animate-spin"></div>
          <h2 className="loading-text">Loading Dashboard...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-wrapper">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="content-wrapper">
          <div className="content-area">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;