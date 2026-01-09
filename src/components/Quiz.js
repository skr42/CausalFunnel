import React from 'react';
import QuestionCard from './QuestionCard';
import '../components/Quiz.css';

const Quiz = ({ questions, currentQuestionIndex, userAnswers, onAnswerSelect, onNextQuestion, onSubmitQuiz }) => {
  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const hasSelectedAnswer = userAnswers[currentQuestionIndex] !== undefined;
  const answeredQuestionsCount = userAnswers.filter(answer => answer !== undefined).length;

  // Don't render quiz if questions are not loaded yet
  if (!questions || questions.length === 0) {
    return (
      <div className="quiz-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading questions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <div className="progress-info">
          <span className="question-counter">
            Question {currentQuestionIndex + 1} of {questions.length}
          </span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {currentQuestion && (
        <QuestionCard
          question={currentQuestion}
          selectedAnswer={userAnswers[currentQuestionIndex]}
          onAnswerSelect={onAnswerSelect}
          disabled={hasSelectedAnswer}
        />
      )}

      <div className="quiz-footer">
        <div className="quiz-actions">
          <button
            className="next-btn"
            onClick={onNextQuestion}
            disabled={!hasSelectedAnswer}
          >
            {isLastQuestion ? 'Finish Quiz' : 'Next Question'}
          </button>
          
          {/* Submit Quiz Button - Only show if not the last question and has at least one answer */}
          {!isLastQuestion && answeredQuestionsCount > 0 && (
            <button
              className="submit-quiz-btn"
              onClick={onSubmitQuiz}
              title={`Submit quiz with ${answeredQuestionsCount} answered questions`}
            >
              Submit Quiz
            </button>
          )}
        </div>
        
        {hasSelectedAnswer && !isLastQuestion && (
          <p className="selection-confirmation">
            Answer selected! Click "Next Question" to continue or "Submit Quiz" to finish early.
          </p>
        )}
        
        {hasSelectedAnswer && isLastQuestion && (
          <p className="selection-confirmation">
            This is the last question! Click "Finish Quiz" to see your results.
          </p>
        )}
      </div>
    </div>
  );
};

export default Quiz;
