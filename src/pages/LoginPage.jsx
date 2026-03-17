import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Moon, Sun, Monitor, Briefcase, CheckCircle, AlertCircle } from 'lucide-react';
import '../styles/login.css'; // We'll create this CSS file next

const LoginPage = () => {
  const navigate = useNavigate();
  const [theme, setTheme] = useState(localStorage.getItem('pro-theme') || 'light');
  const [bizType, setBizType] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    gstin: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('pro-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!bizType) {
      alert('Please select Product or Service based focus area.');
      return;
    }

    setLoading(true);

    // Simulate authentication API call
    setTimeout(() => {
      setLoading(false);
      localStorage.setItem('vendor_auth', 'true');
      localStorage.setItem('vendor_name', formData.name);
      localStorage.setItem('vendor_type', bizType);
      
      const wrapper = document.getElementById('loginWrapper');
      if (wrapper) {
        wrapper.style.animation = 'none';
        void wrapper.offsetWidth; // trigger reflow
        wrapper.style.transform = 'scale(1.02)';
        setTimeout(() => wrapper.style.transform = 'scale(1)', 200);
      }
      
      // Redirect to home/dashboard
      setTimeout(() => navigate('/'), 400);
      
    }, 1500);
  };

  return (
    <div className="login-body" data-theme={theme}>
      {/* Animated background layers */}
      <div className="bg-shapes">
        <div className="shape-1"></div>
        <div className="shape-2"></div>
      </div>

      <div className="main-container" id="loginWrapper">
        {/* Visual Presentation Side (Left) */}
        <div className="visual-panel">
          <div className="visual-content" style={{ textAlign: 'center', justifyContent: 'center' }}>
            <img src="/src/assets/login-brand.png" alt="VendorAI Brand" className="brand-logo" />
            
            <div className="typography-featured">
              <h2>Empower your<br /><strong>local</strong> business.</h2>
              <p>Connect your storefront with AI. Scale locally, reach globally.</p>
            </div>
          </div>
          
          <div className="visual-footer">
            <span className="quote-line">Your AI Partner</span>
          </div>
        </div>

        {/* Interactive Form Side (Right) */}
        <div className="form-panel">
          
          <div className="theme-toggle" onClick={toggleTheme} aria-label="Toggle Bright/Dark Mode">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </div>

          <div className="form-header">
            <h2>VendorAI Portal</h2>
            <p>Enter your details safely to proceed</p>
          </div>

          <form id="proLoginForm" onSubmit={handleSubmit}>
            <div className="inputs-grid">
              <div className="input-group full-width">
                <label htmlFor="name">Legal Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name"
                  className="input-field-custom" 
                  placeholder="John Doe" 
                  value={formData.name}
                  onChange={handleInputChange}
                  required 
                />
              </div>

              <div className="input-group">
                <label htmlFor="email">Business Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  className="input-field-custom" 
                  placeholder="contact@shop.com" 
                  value={formData.email}
                  onChange={handleInputChange}
                  required 
                />
              </div>

              <div className="input-group">
                <label htmlFor="phone">Phone Contact</label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone"
                  className="input-field-custom" 
                  placeholder="+91 XXXX XXXXX" 
                  value={formData.phone}
                  onChange={handleInputChange}
                  required 
                />
              </div>
            </div>

            <div className="input-group full-width" style={{ marginBottom: '0.5rem' }}>
              <label>Primary Focus</label>
            </div>
            
            <div className="choice-container">
              <div 
                className={`choice-card ${bizType === 'Product' ? 'active' : ''}`} 
                onClick={() => setBizType('Product')}
              >
                <span className="icon">
                  <Monitor size={28} strokeWidth={1.5} />
                </span>
                <strong>Product Based</strong>
                <span>Retailers & Inventory</span>
              </div>
              <div 
                className={`choice-card ${bizType === 'Service' ? 'active' : ''}`}
                onClick={() => setBizType('Service')}
              >
                <span className="icon">
                  <Briefcase size={28} strokeWidth={1.5} />
                </span>
                <strong>Service Based</strong>
                <span>Consultants & Agencies</span>
              </div>
            </div>

            <div className="input-group full-width" style={{ marginBottom: '1.5rem' }}>
              <label htmlFor="gstin">GSTIN <span>(Optional)</span></label>
              <input 
                type="text" 
                id="gstin" 
                name="gstin"
                className="input-field-custom" 
                placeholder="e.g. 29GGGGG1314R9Z6"
                value={formData.gstin}
                onChange={handleInputChange}
              />
            </div>

            <button type="submit" className={`btn-submit-custom ${loading ? 'loading' : ''}`}>
              Authenticate and Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
