import React from 'react';

function Sidebar({ activeTab, setActiveTab }) {
  const menuItems = [
    { id: 'leads', label: 'Lead Inbox', icon: '📧' },
    { id: 'pipeline', label: 'Sales Pipeline', icon: '📊' },
    { id: 'notifications', label: 'Notifications', icon: '🔔' },
    { id: 'products', label: 'Product Interest', icon: '📦' },
    { id: 'solutions', label: 'Solution Interest', icon: '💡' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'team', label: 'Team Management', icon: '👥' },
    { id: 'newsletter', label: 'Newsletter Subscribers', icon: '📰' }
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="logo-icon">⚡</div>
          <div className="logo-text">
            <span className="logo-main">Sentra</span>
            <span className="logo-sub">Dashboard</span>
          </div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section">
          <div className="nav-section-title">Main</div>
          {menuItems.slice(0, 2).map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            >
              <span className="nav-item-icon">{item.icon}</span>
              <span className="nav-item-text">{item.label}</span>
              {activeTab === item.id && <div className="nav-item-indicator"></div>}
            </button>
          ))}
        </div>

        <div className="nav-section">
          <div className="nav-section-title">Insights</div>
          {menuItems.slice(2, 6).map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            >
              <span className="nav-item-icon">{item.icon}</span>
              <span className="nav-item-text">{item.label}</span>
              {activeTab === item.id && <div className="nav-item-indicator"></div>}
            </button>
          ))}
        </div>

        <div className="nav-section">
          <div className="nav-section-title">Management</div>
          {menuItems.slice(6).map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            >
              <span className="nav-item-icon">{item.icon}</span>
              <span className="nav-item-text">{item.label}</span>
              {activeTab === item.id && <div className="nav-item-indicator"></div>}
            </button>
          ))}
        </div>
      </nav>

      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="user-avatar">👤</div>
          <div className="user-info">
            <div className="user-name">Admin User</div>
            <div className="user-role">Administrator</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;