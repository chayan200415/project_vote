import React, { useState } from 'react';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import Glossary from './components/Glossary';
import Quiz from './components/Quiz';
import './App.css';

function App() {
  const [activeStageId, setActiveStageId] = useState(1);

  return (
    <div className="app-wrapper">
      <header className="app-header glass">
        <div className="container header-container">
          <div className="logo">
            <span className="logo-icon">🗳️</span>
            <span className="logo-text">Election Process Assistant</span>
          </div>
          <nav className="main-nav">
            <a href="#timeline-section">Timeline</a>
            <a href="#glossary-section">Glossary</a>
            <a href="#quiz-section">Quiz</a>
          </nav>
        </div>
      </header>

      <main>
        <Hero />
        <Timeline activeStageId={activeStageId} setActiveStageId={setActiveStageId} />
        
        {/* We use an anchor div for clean scrolling offset if needed */}
        <div id="glossary-section"></div>
        <Glossary />
        
        <div id="quiz-section"></div>
        <Quiz />
      </main>

      <footer className="app-footer">
        <div className="container text-center">
          <p>© {new Date().getFullYear()} Election Process Assistant. Educating citizens for a stronger democracy.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
