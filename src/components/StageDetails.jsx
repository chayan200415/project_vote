import React from 'react';
import { ArrowLeft, ArrowRight, UserCheck, FileText, Megaphone, CheckSquare, BarChart3 } from 'lucide-react';

const icons = {
  UserCheck: <UserCheck size={32} />,
  FileText: <FileText size={32} />,
  Megaphone: <Megaphone size={32} />,
  CheckSquare: <CheckSquare size={32} />,
  BarChart3: <BarChart3 size={32} />
};

const StageDetails = ({ stage, totalStages, activeStageId, setActiveStageId }) => {
  const handlePrev = () => {
    if (activeStageId > 1) setActiveStageId(activeStageId - 1);
  };

  const handleNext = () => {
    if (activeStageId < totalStages) setActiveStageId(activeStageId + 1);
  };

  return (
    <div className="stage-details animate-fade-in">
      <div className="stage-header">
        <div className="stage-icon-large">
          {icons[stage.iconName]}
        </div>
        <div>
          <h3 className="stage-title-large">Stage {stage.id}: {stage.title}</h3>
          <p className="stage-short-desc">{stage.shortDesc}</p>
        </div>
      </div>
      
      <div className="stage-body">
        <p>{stage.details}</p>
      </div>

      <div className="stage-navigation">
        <button 
          className="btn btn-outline" 
          onClick={handlePrev} 
          disabled={activeStageId === 1}
        >
          <ArrowLeft size={18} /> Previous
        </button>
        <button 
          className="btn btn-primary" 
          onClick={handleNext} 
          disabled={activeStageId === totalStages}
        >
          Next Stage <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default StageDetails;
