import React from 'react';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="homepage">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <span className="logo-icon">IE</span>
            <span className="logo-text">IELTS Excellence</span>
          </div>
          <div className="nav-menu">
            <a href="#home">Home</a>
            <a href="#features">Features</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#contact">Contact</a>
            <button className="nav-cta">Get Started</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">🎯 #1 IELTS Preparation Platform</div>
            <h1 className="hero-title">
              Achieve Your Dream <span className="text-primary">IELTS Score</span>
            </h1>
            <p className="hero-description">
              Master all four IELTS skills with our comprehensive preparation program. 
              Get personalized feedback, practice with real exam scenarios, and boost 
              your band score with AI-powered learning tools.
            </p>
            <div className="hero-buttons">
              <button className="btn-primary">Start Free Trial</button>
              <button className="btn-secondary">View Demo</button>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-number">50K+</div>
                <div className="stat-label">Students Trained</div>
              </div>
              <div className="stat">
                <div className="stat-number">8.5</div>
                <div className="stat-label">Average Band Score</div>
              </div>
              <div className="stat">
                <div className="stat-number">95%</div>
                <div className="stat-label">Success Rate</div>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="score-card">
              <div className="ielts-logo">
                <div className="logo-emoji">📚</div>
                <div className="logo-title">IELTS</div>
                <div className="logo-subtitle">Excellence</div>
              </div>
              <div className="practice-result">
                <div className="result-header">
                  <span>Practice Test Result</span>
                  <span className="score-badge">8.5</span>
                </div>
                <div className="skills-grid">
                  <div className="skill">
                    <div className="skill-name">Reading</div>
                    <div className="skill-score">8.0</div>
                  </div>
                  <div className="skill">
                    <div className="skill-name">Writing</div>
                    <div className="skill-score">8.5</div>
                  </div>
                  <div className="skill">
                    <div className="skill-name">Listening</div>
                    <div className="skill-score">9.0</div>
                  </div>
                  <div className="skill">
                    <div className="skill-name">Speaking</div>
                    <div className="skill-score">8.5</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="section-container">
          <div className="section-header">
            <div className="section-badge">🚀 Our Features</div>
            <h2 className="section-title">
              Everything You Need to <span className="text-primary">Excel in IELTS</span>
            </h2>
            <p className="section-description">
              Our comprehensive platform combines cutting-edge AI technology with proven teaching methods 
              to give you the best IELTS preparation experience.
            </p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🗣️</div>
              <h3 className="feature-title">AI-Powered Speaking Practice</h3>
              <p className="feature-description">
                Practice speaking with our advanced AI system that provides real-time feedback on 
                pronunciation, fluency, and grammar.
              </p>
              <ul className="feature-highlights">
                <li>Real-time feedback</li>
                <li>Accent training</li>
                <li>Pronunciation scoring</li>
              </ul>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📝</div>
              <h3 className="feature-title">Comprehensive Mock Tests</h3>
              <p className="feature-description">
                Take full-length IELTS practice tests that simulate the real exam experience. 
                Get detailed score reports and identify areas for improvement.
              </p>
              <ul className="feature-highlights">
                <li>Full-length tests</li>
                <li>Real exam format</li>
                <li>Detailed analytics</li>
              </ul>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3 className="feature-title">AI Band Score Predictor</h3>
              <p className="feature-description">
                Our intelligent system analyzes your performance across all skills and predicts 
                your likely IELTS band score with 95% accuracy.
              </p>
              <ul className="feature-highlights">
                <li>95% accuracy</li>
                <li>Skill-wise analysis</li>
                <li>Progress tracking</li>
              </ul>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📚</div>
              <h3 className="feature-title">Personalized Study Plans</h3>
              <p className="feature-description">
                Get customized study schedules based on your current level, target score, 
                and available time. Optimize your preparation with smart recommendations.
              </p>
              <ul className="feature-highlights">
                <li>Custom schedules</li>
                <li>Adaptive learning</li>
                <li>Goal-oriented</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="testimonials">
        <div className="section-container">
          <div className="section-header">
            <div className="section-badge">⭐ Student Success Stories</div>
            <h2 className="section-title">
              What Our Students <span className="text-primary">Say About Us</span>
            </h2>
          </div>
          
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="rating">⭐⭐⭐⭐⭐</div>
              <blockquote>
                "The AI-powered speaking practice was a game-changer for me. I improved my 
                speaking score from 6.5 to 8.5 in just 6 weeks."
              </blockquote>
              <div className="testimonial-author">
                <span className="author-emoji">👩‍⚕️</span>
                <div className="author-info">
                  <div className="author-name">Sarah Chen</div>
                  <div className="author-role">Medical Student</div>
                </div>
                <div className="author-score">8.5</div>
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="rating">⭐⭐⭐⭐⭐</div>
              <blockquote>
                "Amazing platform! The mock tests were exactly like the real IELTS exam. 
                Achieved my target score on the first attempt!"
              </blockquote>
              <div className="testimonial-author">
                <span className="author-emoji">👨‍💻</span>
                <div className="author-info">
                  <div className="author-name">Ahmed Hassan</div>
                  <div className="author-role">Software Engineer</div>
                </div>
                <div className="author-score">8.0</div>
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="rating">⭐⭐⭐⭐⭐</div>
              <blockquote>
                "The personalized study plan was perfect for my busy schedule. 
                The AI band score predictor was incredibly accurate!"
              </blockquote>
              <div className="testimonial-author">
                <span className="author-emoji">👩‍🎓</span>
                <div className="author-info">
                  <div className="author-name">Maria Rodriguez</div>
                  <div className="author-role">University Applicant</div>
                </div>
                <div className="author-score">7.5</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="footer">
        <div className="footer-container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="footer-logo">
                <span className="logo-icon">IE</span>
                <span className="logo-text">IELTS Excellence</span>
              </div>
              <p className="footer-description">
                Your trusted partner for IELTS success. We combine AI technology with expert 
                teaching methods to help you achieve your dream band score.
              </p>
            </div>
            
            <div className="footer-section">
              <h3 className="footer-title">Quick Links</h3>
              <ul className="footer-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#features">Features</a></li>
                <li><a href="#testimonials">Testimonials</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h3 className="footer-title">Contact Info</h3>
              <div className="contact-info">
                <p>📧 hello@ieltsexcellence.com</p>
                <p>📞 +1 (555) 123-4567</p>
                <p>📍 New York, USA</p>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2024 IELTS Excellence. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
