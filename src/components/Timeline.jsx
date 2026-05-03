import React from 'react';
import { UserCheck, FileText, Megaphone, CheckSquare, BarChart3 } from 'lucide-react';
import { electionStages } from '../data/electionStages';
import StageDetails from './StageDetails';

const icons = {
  UserCheck: <UserCheck />,
  FileText: <FileText />,
  Megaphone: <Megaphone />,
  CheckSquare: <CheckSquare />,
  BarChart3: <BarChart3 />
};

const Timeline = ({ activeStageId, setActiveStageId }) => {
  return (
    <section id="timeline-section" className="section timeline-section">
      <div className="container">
        <h2 className="text-center">The Journey of an Election</h2>
        
        <div className="timeline-container">
          {/* Stepper Navigation */}
          <div className="timeline-stepper">
            {electionStages.map((stage, index) => {
              const isActive = stage.id === activeStageId;
              const isPast = stage.id < activeStageId;
              
              return (
                <div 
                  key={stage.id} 
                  className={`timeline-step ${isActive ? 'active' : ''} ${isPast ? 'past' : ''}`}
                  onClick={() => setActiveStageId(stage.id)}
                >
                  <div className="step-icon-container">
                    {icons[stage.iconName]}
                  </div>
                  <div className="step-label">
                    <span className="step-number">Stage {stage.id}</span>
                    <span className="step-title">{stage.title}</span>
                  </div>
                  {index < electionStages.length - 1 && <div className="step-connector"></div>}
                </div>
              );
            })}
          </div>

          {/* Details Area */}
          <div className="timeline-details-wrapper glass">
            {electionStages.map(stage => (
              <div 
                key={stage.id} 
                className={`timeline-detail-content ${stage.id === activeStageId ? 'active' : ''}`}
              >
                {stage.id === activeStageId && (
                  <StageDetails 
                    stage={stage} 
                    totalStages={electionStages.length}
                    activeStageId={activeStageId}
                    setActiveStageId={setActiveStageId}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
