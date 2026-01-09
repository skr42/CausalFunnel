import React, { useState, useEffect } from 'react';
import UserForm from './components/UserForm';
import Quiz from './components/Quiz';
import Result from './components/Result';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [userAnswers, setUserAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(1800); 
  const [timerActive, setTimerActive] = useState(false);

  useEffect(() => {
    // Clear any saved user on page load to force registration
    localStorage.removeItem('quizUser');
  }, []);

  useEffect(() => {
    if (timerActive && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);

      return () => clearTimeout(timer);
    } else if (timerActive && timeLeft === 0) {

      calculateScore();
    }
  }, [timeLeft, timerActive]);

  const fetchQuestions = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://opentdb.com/api.php?amount=15');
      const data = await response.json();
      
      if (data.results) {
        const formattedQuestions = data.results.map(question => ({
          ...question,
          shuffledAnswers: shuffleArray([
            ...question.incorrect_answers,
            question.correct_answer
          ])
        }));
        setQuestions(formattedQuestions);
      } else {
        setError('Failed to fetch questions. Please try again.');
      }
    } catch (err) {
      setError('Failed to fetch questions. Please check your internet connection.');
    } finally {
      setLoading(false);
    }
  };

  const shuffleArray = (array) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  const handleUserSubmit = (userData) => {
    setUser(userData);
    localStorage.setItem('quizUser', JSON.stringify(userData));
    fetchQuestions();
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (answer) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = answer;
    setUserAnswers(newAnswers);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      calculateScore();
    }
  };

  const calculateScore = () => {
    let correctAnswers = 0;
    questions.forEach((question, index) => {
      if (userAnswers[index] === question.correct_answer) {
        correctAnswers++;
      }
    });
    setScore(correctAnswers);
    setShowResult(true);
    
    const highScore = localStorage.getItem('quizHighScore');
    if (!highScore || correctAnswers > parseInt(highScore)) {
      localStorage.setItem('quizHighScore', correctAnswers.toString());
      localStorage.setItem('quizHighScoreUser', JSON.stringify(user));
    }
  };

  const handleSubmitQuiz = () => {
    calculateScore();
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowResult(false);
    setUserAnswers([]);
    setTimeLeft(1800);
    setTimerActive(false);
    fetchQuestions();
  };

  const handleNewUser = () => {
    setUser(null);
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowResult(false);
    setUserAnswers([]);
    setTimeLeft(1800); 
    setTimerActive(false);
    setQuestions([]);
    localStorage.removeItem('quizUser');
  };

  // Start timer when questions are loaded
  useEffect(() => {
    if (questions.length > 0 && !timerActive && !showResult) {
      setTimerActive(true);
    }
  }, [questions, timerActive, showResult]);

  return (
    <div className="App">
      <div className="container">
        {/* Show timer only when quiz is active */}
        {user && questions && questions.length > 0 && !showResult && !loading && !error && (
          <div className="global-timer">
            <div className={`timer-display ${timeLeft <= 300 ? 'warning' : ''}`}>
              <span className="timer-icon">⏱️</span>
              <span className="timer-text">{formatTime(timeLeft)}</span>
              <span className="timer-label">Time Remaining</span>
            </div>
          </div>
        )}
        {!user ? (
          <UserForm onSubmit={handleUserSubmit} />
        ) : loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading questions...</p>
          </div>
        ) : error ? (
          <div className="error">
            <p>{error}</p>
            <button onClick={fetchQuestions} className="retry-btn">Retry</button>
          </div>
        ) : showResult ? (
          <Result 
            user={user} 
            score={score} 
            totalQuestions={questions.length}
            onRestart={handleRestart}
            onNewUser={handleNewUser}
          />
        ) : (
          <Quiz
            questions={questions}
            currentQuestionIndex={currentQuestionIndex}
            userAnswers={userAnswers}
            onAnswerSelect={handleAnswerSelect}
            onNextQuestion={handleNextQuestion}
            onSubmitQuiz={handleSubmitQuiz}
          />
        )}
      </div>
    </div>
  );
}

export default App;
