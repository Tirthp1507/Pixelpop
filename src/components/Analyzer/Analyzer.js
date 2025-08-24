// src/components/Analyzer/Analyzer.js
import React, { useState } from 'react';
import styles from './Analyzer.module.css';
import useRevealOnScroll from '../../hooks/useRevealOnScroll';

const Analyzer = () => {
  const [analyzerRef] = useRevealOnScroll();
  const [problem, setProblem] = useState('');
  const [result, setResult] = useState(null);
  const [status, setStatus] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [lastSubmit, setLastSubmit] = useState(0);

  const handleAnalyze = async () => {
    const now = Date.now();
    if (now - lastSubmit < 3000) {
      setStatus('Please wait a moment before trying again.');
      return;
    }
    setLastSubmit(now);

    if (!problem.trim()) {
      setStatus('Please describe your challenge.');
      setResult(null);
      return;
    }

    setIsLoading(true);
    setStatus('Analyzing...');
    setResult(null);

    try {
      // The URL for your Netlify Function
      const response = await fetch('/.netlify/functions/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: problem }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      setResult(data);
      setStatus('Analysis complete.');

    } catch (error) {
      console.error("Error fetching AI response:", error);
      setStatus('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id='analyzer' className={styles.analyzerSection}>
      <div className={`${styles.container} reveal`} ref={analyzerRef}>
        <h2 className={styles.title}>Discover Your Solution</h2>
        <p className={styles.description}>
          Describe your business challenge, and our AI will suggest the best services to help you succeed.
        </p>
        <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
          <label htmlFor='ai-problem' className='sr-only'>Describe your problem</label>
          <textarea
            id='ai-problem'
            rows='4'
            maxLength='1000'
            required
            placeholder="e.g., 'My ROAS is low and I need a better digital marketing strategy.'"
            className={styles.textarea}
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
          />
          <p className={styles.helpText}>Avoid sharing sensitive personal data. Max 1000 characters.</p>
          <div className={styles.formActions}>
            <button
              type='button'
              onClick={handleAnalyze}
              disabled={isLoading}
              className={styles.submitButton}
            >
              {isLoading ? 'Analyzing…' : 'Analyze My Problem'}
            </button>
            <span className={styles.statusText} aria-live='polite'>{status}</span>
          </div>
        </form>

        {result && (
          <div className={styles.resultContainer}>
            <h3 className={styles.resultTitle}>Recommended Services</h3>
            <div className={styles.serviceChips}>
              {result.services?.map(service => (
                <span key={service.id} className={styles.chip}>{service.label}</span>
              ))}
            </div>
            <h4 className={styles.resultSubtitle}>Analysis</h4>
            <p className={styles.resultText}>{result.reason}</p>
            <h4 className={styles.resultSubtitle}>Next Steps</h4>
            <ol className={styles.resultList}>
              {result.steps?.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
            <a href='#contact' className={styles.resultButton}>Book Free Strategy Call</a>
          </div>
        )}
      </div>
    </section>
  );
};

export default Analyzer;
