import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, TrendingUp, Users, Target, Zap, Home, Upload, PlusCircle, MessageCircle, ShoppingBag } from 'lucide-react';

const Layout = () => {
  const navigate = useNavigate();
  const vendorName = localStorage.getItem('vendor_name') || 'Vendor User';

  const handleLogout = () => {
    localStorage.removeItem('vendor_auth');
    localStorage.removeItem('vendor_name');
    localStorage.removeItem('vendor_type');
    navigate('/login');
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo-container">
          <Zap className="nav-icon" style={{ color: 'var(--accent-primary)' }} />
          <span className="logo-text">VendorAI</span>
        </div>
        
        <nav className="nav-links">
          <NavLink 
            to="/" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            end
          >
            <Home className="nav-icon" />
            <span>Home</span>
          </NavLink>
          <NavLink 
            to="/dashboard" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <LayoutDashboard className="nav-icon" />
            <span>Dashboard</span>
          </NavLink>
          <NavLink 
            to="/product-analytics" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <TrendingUp className="nav-icon" />
            <span>Product Analytics</span>
          </NavLink>
          <NavLink 
            to="/customer-insights" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <Users className="nav-icon" />
            <span>Customer Insights</span>
          </NavLink>
          <NavLink 
            to="/demand-forecast" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <Target className="nav-icon" />
            <span>Demand Forecast</span>
          </NavLink>
          <NavLink 
            to="/ai-recommendations" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <Zap className="nav-icon" />
            <span>AI Recommendations</span>
          </NavLink>
          <NavLink 
            to="/marketplace" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <ShoppingBag className="nav-icon" />
            <span>Marketplace</span>
          </NavLink>

          <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', margin: '0.75rem 0' }} />

          <NavLink 
            to="/chatbot" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <MessageCircle className="nav-icon" />
            <span>AI Chatbot</span>
          </NavLink>
          <NavLink 
            to="/upload-data" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <Upload className="nav-icon" />
            <span>Upload Data</span>
          </NavLink>
          <NavLink 
            to="/add-sales" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <PlusCircle className="nav-icon" />
            <span>Add Sales</span>
          </NavLink>
        </nav>
      </aside>

      {/* Main Content Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-main)', overflow: 'hidden' }}>
        <header style={{ 
          display: 'flex', 
          justifyContent: 'flex-end', 
          alignItems: 'center', 
          padding: '1rem 3rem', 
          borderBottom: '1px solid var(--border-color)', 
          backgroundColor: '#ffffff', 
          zIndex: 10,
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{vendorName}</span>
            <button 
              onClick={handleLogout} 
              style={{ 
                padding: '0.4rem 1rem', 
                fontSize: '0.875rem', 
                backgroundColor: 'transparent', 
                color: 'var(--text-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: '0.5rem',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--border-color)';
                e.currentTarget.style.color = 'var(--text-primary)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = 'var(--text-secondary)';
              }}
            >
              Logout
            </button>
          </div>
        </header>
        <main className="main-content" style={{ flex: 1, padding: '2rem 3rem' }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
