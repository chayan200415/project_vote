import React from 'react';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
  const scrollToTimeline = () => {
    const timelineElement = document.getElementById('timeline-section');
    if (timelineElement) {
      timelineElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero section">
      <div className="container hero-container">
        <div className="hero-content animate-fade-in">
          <h1>Your Voice, Your Vote: <br/><span className="text-gradient">Understand the Election Process</span></h1>
          <p className="hero-subtitle">
            Democracy works best when we all participate. Whether you're a first-time voter or just need a refresher, explore our interactive guide to see exactly how your vote makes a difference.
          </p>
          <button className="btn btn-primary hero-btn" onClick={scrollToTimeline}>
            Start Exploring
            <ArrowDown size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
