import React, { useState } from 'react';
import { CheckCircle2, XCircle, RefreshCw } from 'lucide-react';
import { quizQuestions } from '../data/quizQuestions';

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const handleAnswerSelect = (index) => {
    if (isAnswered) return;
    
    setSelectedAnswer(index);
    setIsAnswered(true);
    
    if (index === quizQuestions[currentQuestion].correctAnswerIndex) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setShowResults(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setShowResults(false);
  };

  return (
    <section className="section quiz-section">
      <div className="container">
        <h2 className="text-center">Test Your Knowledge</h2>
        
        <div className="quiz-container glass">
          {showResults ? (
            <div className="quiz-results text-center animate-fade-in">
              <h3>Quiz Complete!</h3>
              <div className="score-display">
                <span className="score-number">{score}</span> / {quizQuestions.length}
              </div>
              <p className="score-message">
                {score === quizQuestions.length ? "Perfect! You're an election expert." : 
                 score >= quizQuestions.length / 2 ? "Good job! You know the basics well." : 
                 "Keep learning! Review the timeline to brush up on the process."}
              </p>
              <button className="btn btn-primary mt-4" onClick={restartQuiz}>
                <RefreshCw size={18} /> Retake Quiz
              </button>
            </div>
          ) : (
            <div className="quiz-question-area animate-fade-in" key={currentQuestion}>
              <div className="quiz-progress">
                Question {currentQuestion + 1} of {quizQuestions.length}
              </div>
              
              <h3 className="question-text">{quizQuestions[currentQuestion].question}</h3>
              
              <div className="options-grid">
                {quizQuestions[currentQuestion].options.map((option, index) => {
                  let buttonClass = "quiz-option";
                  let icon = null;
                  
                  if (isAnswered) {
                    if (index === quizQuestions[currentQuestion].correctAnswerIndex) {
                      buttonClass += " correct";
                      icon = <CheckCircle2 className="result-icon" size={20} />;
                    } else if (index === selectedAnswer) {
                      buttonClass += " incorrect";
                      icon = <XCircle className="result-icon" size={20} />;
                    } else {
                      buttonClass += " disabled";
                    }
                  } else if (selectedAnswer === index) {
                    buttonClass += " selected";
                  }

                  return (
                    <button 
                      key={index} 
                      className={buttonClass}
                      onClick={() => handleAnswerSelect(index)}
                      disabled={isAnswered}
                    >
                      <span>{option}</span>
                      {icon}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="explanation-area animate-fade-in">
                  <p><strong>Explanation:</strong> {quizQuestions[currentQuestion].explanation}</p>
                  <button className="btn btn-primary btn-next" onClick={handleNextQuestion}>
                    {currentQuestion < quizQuestions.length - 1 ? 'Next Question' : 'See Results'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Quiz;
