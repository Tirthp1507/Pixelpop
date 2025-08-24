import React, { useState, useEffect, useRef } from 'react';
import './App.css'; // We will create this file next

// --- DATA (Can be moved to a separate file if it grows) ---
const CS_DB = {
  'hicom-india': {
    url: 'https://www.hicomindia.com/',
    fallbackImage: 'https://placehold.co/600x400/1e3a8a/ffffff?text=Industrial+Supplier',
    title: 'Hicom India: Organic Traffic & Lead Engine Overhaul',
    metrics: ['+148%', 'Organic Sessions', '+92%', 'Qualified Leads', '↑ 11.3', 'Avg. Position'],
    challenge: "Hicom India, a leading industrial supplier, had a technically sound website but struggled with stagnant organic traffic and a low volume of qualified leads.",
    approach: [
      'IA Restructuring & Technical SEO: We overhauled the site structure for better crawlability and fixed Core Web Vitals issues.',
      'Content & Authority Building: We developed topic clusters around their core services, creating content that targeted high-intent keywords.',
      'Lead Flow Revamp: We redesigned key landing pages, optimized forms, and implemented clear CTAs with analytics tracking.'
    ],
    results: 'The result was a significant, measurable growth within two quarters, turning the website into a self-sustaining lead generation engine.'
  },
  'thebtclub': {
    url: null, 
    fallbackImage: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop',
    title: 'TheBTclub: Scaling Performance Marketing',
    metrics: ['3x', 'Sales Growth', '4.5x', 'Return on Ad Spend', '5%', 'Reduction in RTOs'],
    challenge: 'TheBTclub, a fast-growing D2C apparel brand, faced scaling challenges with their paid media. Rising customer acquisition costs and a high return rate were eroding profitability.',
    approach: [
      'Account Restructuring: We rebuilt their Meta and Google ad accounts with a tiered campaign structure.',
      'Creative Testing Flywheel: We established a high-tempo creative testing process to combat ad fatigue and identify winning angles quickly.',
      'Offer & Funnel Optimization: We analyzed data to craft new bundle offers and optimized the checkout flow to increase AOV and reduce returns.'
    ],
    results: 'The project led to marked efficiency and profitability gains within eight weeks, providing a clear path to scale spend while maintaining a healthy blended ROAS.'
  },
  'hikalpaa': {
    url: 'https://www.hikalpaa.org/',
    fallbackImage: 'https://placehold.co/600x400/059669/ffffff?text=Preschool+Website',
    title: 'HiKalpaa.org: Achieving Admissions Target & Lead Optimization',
    metrics: ['+100%', 'Admissions Target Met', '+3x', 'Footfall Growth', '+78%', 'Lead Qualification Rate'],
    challenge: 'HiKalpaa, a leading preschool, faced challenges meeting their admissions target, fluctuating between 60-70%. Their lead generation flow lacked efficiency, leading to low-quality leads and inconsistent conversions.',
    approach: [
      'Lead Funnel Optimization: We implemented a WhatsApp flow for automated lead qualification, filtering high-intent leads.',
      'Targeted Campaigns: We launched Facebook and Instagram ads targeting Bengaluru parents, driving more relevant traffic.',
      'Enhanced User Journey: We revamped landing pages with clear CTAs and optimized forms to improve lead capture and conversion.'
    ],
    results: 'HiKalpaa reached 100% of their admissions target. The combination of targeted campaigns, automated lead qualification, and optimized landing pages helped HiKalpaa exceed their goals.'
  },
  'd2c-footwear': {
     url: null,
     fallbackImage: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1000&auto=format&fit=crop',
     title: 'Optimizing Paid Media for D2C Footwear Brand',
     metrics: ['+4.5x', 'Return on Ad Spend', '+2.5%', 'Conversion Rate Boost', '+25%', 'Increase in AOV'],
     challenge: 'A D2C footwear brand was struggling to optimize its paid media campaigns. While traffic was consistent, their ROAS was underperforming at 2.0x, and the conversion rate hovered around 1%.',
     approach: [
         'Paid Media Strategy Optimization: We refined audience segmentation, implementing more specific interest-based targeting and leveraging dynamic creative optimization.',
         'Landing Page Optimization: We A/B tested various landing page designs, focusing on improving the user experience and streamlining the checkout process.',
         'Product Bundling & Upselling: We introduced product bundling on the checkout page to increase AOV and total sales per customer.'
     ],
     results: 'Optimized targeting and creative strategies resulted in a significant improvement in ROAS, achieving 4.5x within three months. Website optimizations led to a steady increase in conversion rates from 1% to 2.5%.'
  }
};
const caseStudies = Object.keys(CS_DB);


// --- Main App Component ---
function App() {
  // --- STATE MANAGEMENT ---
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [headerClass, setHeaderClass] = useState('header-on-dark');
  const [problem, setProblem] = useState('');
  const [analyzerResult, setAnalyzerResult] = useState(null);
  const [analyzerStatus, setAnalyzerStatus] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeCase, setActiveCase] = useState(null);
  const [formData, setFormData] = useState({
    Name: '', 'Company Name': '', Email: '', 'Phone Number': '', 'Services Required': ''
  });
  const [formMessage, setFormMessage] = useState({ text: '', type: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // --- REFS FOR ANIMATIONS ---
  const revealRefs = useRef([]);
  const addToRefs = (el) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el);
    }
  };

  // --- EFFECTS (Lifecycle Logic) ---

  // Effect for Reveal-on-Scroll Animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 }
    );
    revealRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });
    return () => revealRefs.current.forEach(ref => {
      if (ref) observer.unobserve(ref);
    });
  }, []);

  // Effect for Dynamic Header Style
  useEffect(() => {
    const handleScroll = () => {
      const lightSections = document.querySelectorAll('#analyzer, #services, #work');
      let onLightBg = false;
      lightSections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 80 && rect.bottom >= 80) onLightBg = true;
      });

      if (window.scrollY > 50) {
        setHeaderClass(onLightBg ? 'header-on-light' : 'header-scrolled-dark');
      } else {
        setHeaderClass(onLightBg ? 'header-on-light' : 'header-on-dark');
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Effect for Case Study Auto-Slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % caseStudies.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [caseStudies.length]);

  // Effect for closing modal with Escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setActiveCase(null);
    };
    if (activeCase) {
      window.addEventListener('keydown', handleEsc);
      document.body.classList.add('no-scroll');
    }
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.classList.remove('no-scroll');
    };
  }, [activeCase]);

  // --- HANDLER FUNCTIONS ---

  const handleAnalyze = async () => {
    if (!problem.trim()) {
      setAnalyzerStatus('Please describe your challenge.');
      return;
    }
    setIsAnalyzing(true);
    setAnalyzerStatus('Analyzing...');
    setAnalyzerResult(null);
    try {
      const response = await fetch('/.netlify/functions/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: problem }),
      });
      if (!response.ok) throw new Error('API request failed');
      const data = await response.json();
      setAnalyzerResult(data);
      setAnalyzerStatus('Analysis complete.');
    } catch (error) {
      console.error("Error fetching AI response:", error);
      setAnalyzerStatus('An error occurred. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!formData.Name || !formData.Email || !formData['Services Required']) {
      setFormMessage({ text: 'Please fill out all required fields.', type: 'error' });
      return;
    }
    setIsSubmitting(true);
    setFormMessage({ text: 'Sending...', type: 'info' });
    const formBody = new FormData(e.target);
    try {
      // IMPORTANT: Replace with your actual Google Apps Script URL
      await fetch('https://script.google.com/macros/s/AKfycbxa5ZIrbYZO5kSGZT4LJeSuzr5Qo3CjVUon5JzHrrsHibOIFD8d0BIfgkAEbxpfHbIWUw/exec', { method: 'POST', body: formBody });
      setFormMessage({ text: 'Thank you! Your message has been sent.', type: 'success' });
      setFormData({ Name: '', 'Company Name': '', Email: '', 'Phone Number': '', 'Services Required': '' });
    } catch (error) {
      setFormMessage({ text: 'An error occurred. Please try again.', type: 'error' });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const handleFormChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const goToSlide = (index) => {
    setCurrentIndex((index + caseStudies.length) % caseStudies.length);
  };

  // --- RENDER ---
  return (
    <>
      {/* ===== Header ===== */}
      <header className={`header-base ${headerClass}`}>
        <a href="/" className="header-logo-link">
          <svg className="header-logo-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 14H3C2.44772 14 2 13.5523 2 13V5C2 4.44772 2.44772 4 3 4H21C21.5523 4 22 4.44772 22 5V13C22 13.5523 21.5523 14 21 14Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M6 8H6.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M9 8H9.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 8H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M7 20L17 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 14V20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span className='header-logo-text'>PixelPop</span>
        </a>
        <nav className='header-desktop-nav'>
          <a href='#services'>Services</a>
          <a href='#work'>Work</a>
          <a href='#contact'>Contact</a>
        </nav>
        <div className='header-desktop-cta'>
          <a href='https://calendly.com/pixel-pop-digital' target="_blank" rel="noopener noreferrer" className='book-call-btn'>Book Call</a>
        </div>
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className='header-menu-btn' aria-label='Open navigation menu'>
          <svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor' className='header-menu-icon'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M4 6h16M4 12h16M4 18h16' /></svg>
        </button>
        <div className={`header-mobile-menu ${isMenuOpen ? 'open' : ''}`}>
          <a href='#services' onClick={() => setIsMenuOpen(false)}>Services</a>
          <a href='#work' onClick={() => setIsMenuOpen(false)}>Work</a>
          <a href='#contact' onClick={() => setIsMenuOpen(false)}>Contact</a>
          <a href='https://calendly.com/pixel-pop-digital' target="_blank" rel="noopener noreferrer" className='book-call-btn' onClick={() => setIsMenuOpen(false)}>Book Call</a>
        </div>
      </header>
      
      <main>
        {/* ===== Hero Section ===== */}
        <section id="hero" className="hero-section">
          <div className="hero-overlay"></div>
          <div className="hero-content reveal" ref={addToRefs}>
            <h1>Your Digital Partner</h1>
            <p>Expert design, development, and digital marketing services</p>
            <div className='hero-buttons'>
              <a href='https://calendly.com/pixel-pop-digital' target="_blank" rel="noopener noreferrer" className='btn btn-primary'>Book Call</a>
              <a href='#services' className='btn btn-secondary'>See Services</a>
            </div>
          </div>
        </section>

        {/* ===== AI Analyzer Section ===== */}
        <section id='analyzer' className="analyzer-section">
          <div className="container reveal" ref={addToRefs}>
            <h2>Discover Your Solution</h2>
            <p className="description">Describe your business challenge, and our AI will suggest the best services to help you succeed.</p>
            <form className='analyzer-form' onSubmit={(e) => e.preventDefault()}>
              <textarea
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                rows='4'
                maxLength='1000'
                required
                placeholder="e.g., 'My ROAS is low and I need a better digital marketing strategy.'"
              />
              <p className='help-text'>Avoid sharing sensitive personal data. Max 1000 characters.</p>
              <div className='form-actions'>
                <button type='button' onClick={handleAnalyze} disabled={isAnalyzing}>
                  {isAnalyzing ? 'Analyzing…' : 'Analyze My Problem'}
                </button>
                <span aria-live='polite'>{analyzerStatus}</span>
              </div>
            </form>
            {analyzerResult && (
              <div className='analyzer-result'>
                <h3>Recommended Services</h3>
                <div className='service-chips'>
                  {analyzerResult.services?.map(s => <span key={s.id} className='chip'>{s.label}</span>)}
                </div>
                <h4>Analysis</h4>
                <p>{analyzerResult.reason}</p>
                <h4>Next Steps</h4>
                <ol>
                  {analyzerResult.steps?.map((step, i) => <li key={i}>{step}</li>)}
                </ol>
                <a href='#contact' className='btn btn-primary'>Book Free Strategy Call</a>
              </div>
            )}
          </div>
        </section>

        {/* ===== Services Section ===== */}
        <section id='services' className="services-section">
          <div className="container">
            <div className="section-header reveal" ref={addToRefs}>
              <h2>Services</h2>
              <p className="description">We create digital experiences that not only engage but also drive business growth.</p>
            </div>
            <div className="services-grid">
              {/* Design Card */}
              <article className="service-card reveal" ref={addToRefs}>
                <div className="service-card-header">
                  <div className="icon-wrapper"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" /></svg></div>
                  <h3>Design</h3>
                </div>
                <ul>
                  <li><span>✓</span>Website Design</li>
                  <li><span>✓</span>Mobile App Design</li>
                  <li><span>✓</span>WebApp Design</li>
                  <li><span>✓</span>System Design</li>
                  <li><span>✓</span>Product Design</li>
                  <li><span>✓</span>UI/UX Design & Audit</li>
                </ul>
              </article>
              {/* Technology Card */}
              <article className="service-card reveal" ref={addToRefs}>
                <div className="service-card-header">
                    <div className="icon-wrapper"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg></div>
                    <h3>Technology</h3>
                </div>
                <ul>
                    <li><span>✓</span>Web Development</li>
                    <li><span>✓</span>Mobile Apps Development</li>
                    <li><span>✓</span>Web Apps Development</li>
                </ul>
              </article>
              {/* Digital Marketing Card */}
              <article className="service-card reveal" ref={addToRefs}>
                  <div className="service-card-header">
                      <div className="icon-wrapper"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg></div>
                      <h3>Digital Marketing</h3>
                  </div>
                  <ul>
                      <li><span>✓</span>Performance Marketing</li>
                      <li><span>✓</span>WhatsApp Marketing</li>
                      <li><span>✓</span>SEO</li>
                  </ul>
              </article>
            </div>
          </div>
        </section>

        {/* ===== Case Studies Section ===== */}
        <section id='work' className="work-section">
          <div className="container">
            <h2 className="reveal" ref={addToRefs}>Case Studies</h2>
            <div className="slider-container reveal" ref={addToRefs}>
              <div className="slider-track" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
                {caseStudies.map(key => {
                  const cs = CS_DB[key];
                  return (
                    <div key={key} className="slide">
                      <div className="slide-content">
                        <div className="website-preview">
                          {cs.url ? 
                            <iframe src={cs.url} title={`${cs.title} preview`} loading="lazy" sandbox="allow-scripts allow-same-origin"></iframe> : 
                            <img src={cs.fallbackImage} alt={cs.title} loading="lazy" />
                          }
                        </div>
                        <div className="slide-text">
                          <h3>{cs.title}</h3>
                          <div className="slide-metrics">
                            {cs.metrics.filter((_,i) => i % 2 === 0).map((m, i) => (
                              <div key={i}>
                                <p>{cs.metrics[i*2]}</p>
                                <p>{cs.metrics[i*2+1]}</p>
                              </div>
                            ))}
                          </div>
                          <button className="read-more" onClick={() => setActiveCase(key)}>Read Full Case Study →</button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <button className="slider-nav prev" onClick={() => goToSlide(currentIndex - 1)} aria-label="Previous slide">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
              </button>
              <button className="slider-nav next" onClick={() => goToSlide(currentIndex + 1)} aria-label="Next slide">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
              </button>
              <div className="slider-dots">
                {caseStudies.map((_, index) => (
                  <button key={index} className={currentIndex === index ? 'active' : ''} onClick={() => goToSlide(index)} aria-label={`Go to slide ${index + 1}`} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===== Contact Section ===== */}
        <section id='contact' className="contact-section">
          <div className="container reveal" ref={addToRefs}>
            <h2>Get in Touch</h2>
            <p className="description">Have a project in mind? Fill out the form below and we’ll get back to you within 24 hours.</p>
            {formMessage.text && <div className={`form-message ${formMessage.type}`}>{formMessage.text}</div>}
            <form className="contact-form" onSubmit={handleContactSubmit} noValidate>
              <input name='Name' type='text' placeholder='Name' required value={formData.Name} onChange={handleFormChange} />
              <input name='Company Name' type='text' placeholder='Company Name' value={formData['Company Name']} onChange={handleFormChange} />
              <input name='Email' type='email' placeholder='Email' required value={formData.Email} onChange={handleFormChange} />
              <input name='Phone Number' type='tel' placeholder='Phone Number' value={formData['Phone Number']} onChange={handleFormChange} />
              <select name='Services Required' required value={formData['Services Required']} onChange={handleFormChange}>
                <option value="" disabled>Select a service...</option>
                <optgroup label="Design"><option>Website Design</option><option>Mobile App Design</option></optgroup>
                <optgroup label="Technology"><option>Web Development</option><option>Mobile Apps Development</option></optgroup>
                <optgroup label="Digital Marketing"><option>Performance Marketing</option><option>SEO</option></optgroup>
              </select>
              <button type='submit' disabled={isSubmitting}>{isSubmitting ? 'Sending...' : 'Send Message'}</button>
            </form>
          </div>
        </section>
      </main>

      {/* ===== Footer ===== */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <h3>PixelPop Digital</h3>
              <p>Bengaluru, Karnataka, India</p>
            </div>
            <div>
              <h3>Get in Touch</h3>
              <ul>
                <li><a href="mailto:connect@pixelpopdigi.com">connect@pixelpopdigi.com</a></li>
                <li><a href="https://wa.me/919354049041" target="_blank" rel="noopener noreferrer">WhatsApp: +91 9354049041</a></li>
              </ul>
            </div>
            <div>
              <h3>Follow Us</h3>
              <a href="https://www.linkedin.com/company/pixelpopdigital" target="_blank" rel="noopener noreferrer" className="social-icon">
                <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd"/></svg>
              </a>
            </div>
          </div>
          <div className="footer-copyright">
            &copy; {new Date().getFullYear()} PixelPop Digital. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Case Study Overlay Modal */}
      {activeCase && (
        <div className="case-study-overlay active" onClick={() => setActiveCase(null)}>
          <article onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setActiveCase(null)} aria-label="Close case study">
              <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='currentColor'><path fillRule='evenodd' d='M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z' clipRule='evenodd'/></svg>
            </button>
            <div className="overlay-content">
              <h1>{CS_DB[activeCase].title}</h1>
              {/* Add the rest of the detailed case study content here */}
            </div>
          </article>
        </div>
      )}
    </>
  );
}

export default App;
