import React, { useState, useEffect, useRef } from 'react';
import './StatsCounter.css';

const statsData = [
  { number: 21, suffix: '+', label: 'Años de Experiencia' },
  { number: 9, suffix: '+', label: 'Líneas de Crucero' },
  { number: 5000, suffix: '+', label: 'Viajeros Felices' },
  { number: 50, suffix: '+', label: 'Destinos Mundiales' }
];

const StatItem = ({ stat }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    
    if (elementRef.current) {
      observer.observe(elementRef.current);
    }
    
    return () => {
      if (elementRef.current) observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    
    let startTimestamp = null;
    const duration = 2000;
    
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      setCount(Math.floor(progress * stat.number));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(stat.number);
      }
    };
    
    window.requestAnimationFrame(step);
  }, [isVisible, stat.number]);

  return (
    <div className="stat-card" ref={elementRef}>
      <div className="stat-number">
        {count}{stat.suffix}
      </div>
      <div className="stat-label">{stat.label}</div>
    </div>
  );
};

const StatsCounter = () => {
  return (
    <section className="stats-section">
      <div className="stats-container">
        <div className="stats-grid">
          {statsData.map((stat, index) => (
            <StatItem key={index} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;
