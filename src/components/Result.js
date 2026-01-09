import React, { useEffect, useState } from 'react';
import '../components/Result.css';

const Result = ({ user, score, totalQuestions, onRestart, onNewUser }) => {
  const [highScore, setHighScore] = useState(null);
  const [highScoreUser, setHighScoreUser] = useState(null);

  useEffect(() => {
    const savedHighScore = localStorage.getItem('quizHighScore');
    const savedHighScoreUser = localStorage.getItem('quizHighScoreUser');
    
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore));
    }
    
    if (savedHighScoreUser) {
      setHighScoreUser(JSON.parse(savedHighScoreUser));
    }
  }, []);

  const percentage = Math.round((score / totalQuestions) * 100);
  const isNewHighScore = highScore === null || score > highScore;

  const getPerformanceMessage = () => {
    if (percentage >= 90) return "Outstanding! 🏆";
    if (percentage >= 80) return "Excellent! 🌟";
    if (percentage >= 70) return "Great job! 👏";
    if (percentage >= 60) return "Good effort! 👍";
    if (percentage >= 50) return "Not bad! 📚";
    return "Keep practicing! 💪";
  };

  const getPerformanceColor = () => {
    if (percentage >= 80) return "#4CAF50";
    if (percentage >= 60) return "#FF9800";
    if (percentage >= 40) return "#FF5722";
    return "#f44336";
  };

  return (
    <div className="result-container">
      <div className="result-card">
        <div className="result-header">
          <h1>Quiz Complete! 🎯</h1>
          <p className="performance-message" style={{ color: getPerformanceColor() }}>
            {getPerformanceMessage()}
          </p>
        </div>

        <div className="score-display">
          <div className="score-circle">
            <div className="score-percentage">{percentage}%</div>
            <div className="score-text">Score</div>
          </div>
          
          <div className="score-details">
            <h2>{score} out of {totalQuestions}</h2>
            <p>questions answered correctly</p>
          </div>
        </div>

        <div className="user-info">
          <div className="info-item">
            <span className="label">Name:</span>
            <span className="value">{user.name}</span>
          </div>
          <div className="info-item">
            <span className="label">Email:</span>
            <span className="value">{user.email}</span>
          </div>
        </div>

        {isNewHighScore && (
          <div className="high-score-announcement">
            🎉 New High Score! 🎉
          </div>
        )}

        {highScore !== null && !isNewHighScore && (
          <div className="high-score-info">
            <p>
              High Score: <strong>{highScore}/{totalQuestions}</strong> by {highScoreUser?.name}
            </p>
          </div>
        )}

        <div className="action-buttons">
          <button onClick={onRestart} className="restart-btn">
            🔄 Restart Quiz
          </button>
          <button onClick={onNewUser} className="new-user-btn">
            👤 New User
          </button>
        </div>

        <div className="statistics">
          <h3>Performance Statistics</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-value">{percentage}%</span>
              <span className="stat-label">Accuracy</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{score}</span>
              <span className="stat-label">Correct</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{totalQuestions - score}</span>
              <span className="stat-label">Incorrect</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{totalQuestions}</span>
              <span className="stat-label">Total</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Result;
