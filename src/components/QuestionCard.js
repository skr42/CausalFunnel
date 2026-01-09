import React from 'react';
import '../components/QuestionCard.css';

const QuestionCard = ({ question, selectedAnswer, onAnswerSelect, disabled }) => {
  const decodeHtml = (html) => {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
  };

  const handleAnswerClick = (answer) => {
    if (!disabled) {
      onAnswerSelect(answer);
    }
  };

  return (
    <div className="question-card">
      <div className="question-header">
        <span className="category">{decodeHtml(question.category)}</span>
        <span className="difficulty">{question.difficulty}</span>
      </div>
      
      <h2 className="question-text">
        {decodeHtml(question.question)}
      </h2>

      <div className="answers-container">
        {question.shuffledAnswers.map((answer, index) => {
          const isSelected = selectedAnswer === answer;
          const isCorrect = answer === question.correct_answer;
          
          return (
            <button
              key={index}
              className={`answer-btn ${isSelected ? 'selected' : ''} ${
                disabled && isCorrect ? 'correct' : ''
              } ${disabled && isSelected && !isCorrect ? 'incorrect' : ''}`}
              onClick={() => handleAnswerClick(answer)}
              disabled={disabled}
            >
              <span className="answer-text">{decodeHtml(answer)}</span>
              {disabled && isCorrect && (
                <span className="answer-indicator correct">✓</span>
              )}
              {disabled && isSelected && !isCorrect && (
                <span className="answer-indicator incorrect">✗</span>
              )}
            </button>
          );
        })}
      </div>

      {disabled && (
        <div className="answer-feedback">
          {selectedAnswer === question.correct_answer ? (
            <p className="feedback correct">Correct! Well done! 🎉</p>
          ) : (
            <p className="feedback incorrect">
              Incorrect. The correct answer was: {decodeHtml(question.correct_answer)}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default QuestionCard;
