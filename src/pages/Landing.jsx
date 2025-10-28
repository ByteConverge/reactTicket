// src/pages/Landing.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

const Landing = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      {/* Hero Section */}
      <section className="hero">
        {/* Decorative Circles */}
        <div className="decorative-circle circle-1"></div>
        <div className="decorative-circle circle-2"></div>
        
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1>Streamline Your Support Process</h1>
              <p>
                Manage customer tickets efficiently with our powerful ticketing system. 
                Track, prioritize, and resolve issues faster than ever before.
              </p>
              <div className="hero-buttons">
                <Link to="/login" className="btn btn-secondary">
                  Login to Dashboard
                </Link>
                <Link to="/signup" className="btn btn-primary">
                  Get Started Free
                </Link>
              </div>
            </div>
          </div>
        </div>
        
        {/* Wave Background */}
        <div className="hero-wave">
          <svg 
            viewBox="0 0 1200 120" 
            preserveAspectRatio="none" 
            className="w-full h-20 md:h-32"
          >
            <path 
              d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" 
              opacity=".25" 
              className="shape-fill"
            ></path>
            <path 
              d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" 
              opacity=".5" 
              className="shape-fill"
            ></path>
            <path 
              d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" 
              className="shape-fill"
            ></path>
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <h2>Everything You Need for Support</h2>
            <p>
              Powerful features to manage your customer support efficiently and effectively.
            </p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card card">
              <div className="feature-icon">
                <div className="feature-icon-inner"></div>
              </div>
              <h3>Easy Ticket Management</h3>
              <p>
                Create, track, and resolve tickets with our intuitive interface designed 
                for speed and efficiency. Assign priorities and categories effortlessly.
              </p>
            </div>
            
            <div className="feature-card card">
              <div className="feature-icon">
                <div className="feature-icon-inner"></div>
              </div>
              <h3>Real-time Updates</h3>
              <p>
                Stay informed with live status updates, notifications, and collaborative 
                features for your team. Never miss an important update again.
              </p>
            </div>
            
            <div className="feature-card card">
              <div className="feature-icon">
                <div className="feature-icon-inner"></div>
              </div>
              <h3>Advanced Analytics</h3>
              <p>
                Gain insights into your support performance with detailed reports and 
                analytics dashboard. Make data-driven decisions to improve your service.
              </p>
            </div>

            <div className="feature-card card">
              <div className="feature-icon">
                <div className="feature-icon-inner"></div>
              </div>
              <h3>Team Collaboration</h3>
              <p>
                Work seamlessly with your support team. Assign tickets, share notes, 
                and collaborate in real-time to resolve issues faster.
              </p>
            </div>

            <div className="feature-card card">
              <div className="feature-icon">
                <div className="feature-icon-inner"></div>
              </div>
              <h3>Customer Portal</h3>
              <p>
                Provide your customers with a self-service portal to submit tickets, 
                track progress, and find solutions in your knowledge base.
              </p>
            </div>

            <div className="feature-card card">
              <div className="feature-icon">
                <div className="feature-icon-inner"></div>
              </div>
              <h3>Mobile Ready</h3>
              <p>
                Access your ticketing system from anywhere. Our fully responsive 
                design works perfectly on all devices - desktop, tablet, and mobile.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Transform Your Support?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of teams who use our ticketing system to deliver exceptional customer support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup" className="btn btn-secondary">
                Start Free Trial
              </Link>
              <Link to="/login" className="btn btn-primary bg-white text-primary-600 hover:bg-gray-100">
                Schedule Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;