import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { DataContext } from '../context/DataContext';
import { TrendingUp, BarChart3, Users, Zap, PieChart, Activity, Package, ShoppingCart, ArrowRight, MessageCircle, ShoppingBag } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const { data } = useContext(DataContext);
  
  const vendorName = localStorage.getItem('vendor_name') || 'Vendor';
  const vendorType = localStorage.getItem('vendor_type') || 'Business';
  const totalRecords = data?.length || 0;

  const quickStats = [
    {
      label: 'Total Data Points',
      value: totalRecords,
      icon: BarChart3,
      color: '#2563eb',
      bg: 'rgba(37, 99, 235, 0.08)'
    },
    {
      label: 'Active Metrics',
      value: '8',
      icon: Activity,
      color: '#059669',
      bg: 'rgba(5, 150, 105, 0.08)'
    },
    {
      label: 'Products Tracked',
      value: '12',
      icon: Package,
      color: '#d97706',
      bg: 'rgba(217, 119, 6, 0.08)'
    }
  ];

  const quickActions = [
    {
      title: 'Marketplace',
      description: 'Browse products & services',
      icon: '🛍️',
      path: '/marketplace',
      color: '#2563eb'
    },
    {
      title: 'Dashboard',
      description: 'View performance metrics',
      icon: '📊',
      path: '/dashboard',
      color: '#059669'
    },
    {
      title: 'Analytics',
      description: 'Analyze product trends',
      icon: '📈',
      path: '/product-analytics',
      color: '#d97706'
    },
    {
      title: 'Customer Insights',
      description: 'Customer behavior analysis',
      icon: '👥',
      path: '/customer-insights',
      color: '#7c3aed'
    },
    {
      title: 'AI Chatbot',
      description: 'Get instant business insights',
      icon: '🤖',
      path: '/chatbot',
      color: '#dc2626'
    },
    {
      title: 'Upload Data',
      description: 'Add new data sources',
      icon: '📤',
      path: '/upload-data',
      color: '#0891b2'
    }
  ];

  return (
    <div className="main-content" style={{ position: 'relative' }}>
      {/* Decorative background elements */}
      <div style={{
        position: 'absolute',
        top: '-50px',
        right: '-100px',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(37, 99, 235, 0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 0
      }}></div>
      
      <div style={{
        position: 'absolute',
        bottom: '100px',
        left: '-150px',
        width: '300px',
        height: '300px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(5, 150, 105, 0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 0
      }}></div>

      {/* Content wrapper */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Header Section */}
        <div className="header-bar" style={{ marginBottom: '2.5rem' }}>
          <div>
            <h1 className="page-title" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
              Welcome back, {vendorName}! 👋
            </h1>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', fontSize: '1.05rem' }}>
              {vendorType}-based business | Manage your operations with AI-powered insights
            </p>
          </div>
        </div>

        {/* Quick Stats Cards */}
        <div className="grid-cards">
          {quickStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div 
                key={stat.label} 
                className="card" 
                style={{ 
                  borderLeft: `5px solid ${stat.color}`,
                  backgroundColor: stat.bg,
                  background: `linear-gradient(135deg, ${stat.bg} 0%, rgba(255,255,255,0.5) 100%)`,
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-card)';
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <p className="card-title" style={{ fontSize: '0.9rem' }}>{stat.label}</p>
                    <p className="card-value" style={{ fontSize: '2.2rem', marginTop: '0.5rem' }}>{stat.value}</p>
                  </div>
                  <div style={{ 
                    width: '50px', 
                    height: '50px', 
                    borderRadius: '0.75rem',
                    backgroundColor: stat.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: 0.8
                  }}>
                    <Icon size={24} color="white" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Actions Section */}
        <div style={{ marginTop: '3rem' }}>
          <h2 style={{ 
            color: 'var(--text-primary)', 
            marginBottom: '1.5rem', 
            fontSize: '1.5rem', 
            fontWeight: '700',
            letterSpacing: '-0.01em'
          }}>
            Quick Actions
          </h2>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', 
            gap: '1.25rem'
          }}>
            {quickActions.map((action) => (
              <button
                key={action.path}
                onClick={() => navigate(action.path)}
                className="card"
                style={{
                  border: 'none',
                  cursor: 'pointer',
                  padding: '1.5rem',
                  borderRadius: '1rem',
                  textAlign: 'left',
                  backgroundColor: 'white',
                  borderTop: `4px solid ${action.color}`,
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  position: 'relative',
                  overflow: 'hidden',
                  background: `linear-gradient(135deg, #ffffff 0%, ${action.color}08 100%)`
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.boxShadow = `0 20px 40px -10px ${action.color}40`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-card)';
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <span style={{ fontSize: '2.5rem' }}>{action.icon}</span>
                  <ArrowRight size={20} color={action.color} style={{ opacity: 0.6 }} />
                </div>
                <h3 style={{ 
                  color: 'var(--text-primary)', 
                  marginBottom: '0.5rem', 
                  fontSize: '1.1rem', 
                  fontWeight: '600' 
                }}>
                  {action.title}
                </h3>
                <p style={{ 
                  color: 'var(--text-secondary)', 
                  fontSize: '0.95rem',
                  margin: 0
                }}>
                  {action.description}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Info Banner */}
        <div style={{
          marginTop: '3rem',
          padding: '1.5rem',
          background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.1) 0%, rgba(5, 150, 105, 0.05) 100%)',
          borderRadius: '1rem',
          border: '1px solid rgba(37, 99, 235, 0.2)',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <div style={{ fontSize: '2rem' }}>💡</div>
          <div>
            <h3 style={{ color: 'var(--text-primary)', margin: '0 0 0.3rem 0', fontWeight: '600' }}>
              Pro Tip: Explore the Marketplace
            </h3>
            <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.95rem' }}>
              Discover new products and services from our curated marketplace. Compare offerings, get AI insights, and grow your business partnerships.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
