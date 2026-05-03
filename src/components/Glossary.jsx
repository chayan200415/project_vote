import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { glossaryTerms } from '../data/glossaryTerms';

const Glossary = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTerms = glossaryTerms.filter(item => 
    item.term.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="section glossary-section bg-light">
      <div className="container">
        <div className="glossary-header">
          <h2>Jargon Buster</h2>
          <p>Politics has its own language. Use our glossary to understand common terms.</p>
        </div>

        <div className="glossary-container glass">
          <div className="search-bar">
            <Search className="search-icon" size={20} />
            <input 
              type="text" 
              placeholder="Search for a term..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="terms-grid">
            {filteredTerms.length > 0 ? (
              filteredTerms.map((item, index) => (
                <div key={index} className="term-card">
                  <h4>{item.term}</h4>
                  <p>{item.definition}</p>
                </div>
              ))
            ) : (
              <div className="no-results">
                <p>No terms found matching "{searchTerm}"</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Glossary;
