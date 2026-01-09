# Quiz Application

A fully functional quiz application built with React JS that fetches questions from the Open Trivia DB API.

## Features

### Core Functionality
- **User Registration**: Collects user name and email with validation before starting the quiz
- **Quiz Questions**: Fetches 15 questions from Open Trivia DB API
- **Interactive Quiz**: One question at a time with multiple choice answers
- **Answer Shuffling**: Randomly shuffles correct and incorrect answers
- **Score Tracking**: Real-time score calculation and tracking
- **Results Page**: Comprehensive results with user information and statistics

### Advanced Features
- **Timer**: 30-second countdown timer for each question
- **Progress Tracking**: Visual progress bar and question counter
- **Local Storage**: Saves user data and high scores
- **Form Validation**: Real-time validation for name and email inputs
- **Error Handling**: Graceful error handling for API failures
- **Responsive Design**: Mobile-friendly responsive UI

### UI/UX Features
- **Loading States**: Beautiful loading spinner while fetching questions
- **Visual Feedback**: Color-coded difficulty levels and answer feedback
- **Smooth Transitions**: CSS animations and hover effects
- **Modern Design**: Clean, modern interface with gradient backgrounds
- **Accessibility**: Semantic HTML and keyboard navigation support

## Project Structure

```
quiz-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── UserForm.js
│   │   ├── UserForm.css
│   │   ├── Quiz.js
│   │   ├── Quiz.css
│   │   ├── QuestionCard.js
│   │   ├── QuestionCard.css
│   │   ├── Result.js
│   │   └── Result.css
│   ├── App.js
│   ├── App.css
│   └── index.js
├── package.json
└── README.md
```

## Components

### App.js
Main application component that manages:
- User state and localStorage
- Quiz questions and API calls
- Navigation between different views
- Score calculation and high score tracking

### UserForm.js
Handles user registration with:
- Name and email input fields
- Real-time form validation
- Email format validation
- Error message display

### Quiz.js
Manages the quiz flow with:
- Question navigation
- Timer functionality (30 seconds per question)
- Progress tracking
- Answer selection handling

### QuestionCard.js
Displays individual questions with:
- Question text and category
- Multiple choice answers
- Visual feedback for correct/incorrect answers
- Answer selection and submission

### Result.js
Shows quiz results with:
- Final score and percentage
- User information display
- High score tracking
- Performance statistics
- Restart and new user options

## How to Run the Project

### Prerequisites
- Node.js (version 14 or higher)
- npm (version 6 or higher)

### Installation Steps

1. **Navigate to the project directory:**
   ```bash
   cd c:/Users/hp/Desktop/CF
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   The application will automatically open in your default browser at `http://localhost:3000`

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production


## Usage

1. **Start the Quiz**: Enter your name and email address in the registration form
2. **Answer Questions**: Select one answer for each question within 30 seconds
3. **View Results**: See your score, statistics, and high score information
4. **Restart or New User**: Choose to restart the quiz or register as a new user

## API Integration

The application uses the Open Trivia DB API:
- **Endpoint**: `https://opentdb.com/api.php?amount=15`
- **Questions**: 15 random questions from various categories
- **Categories**: Mixed categories including science, history, geography, and more
- **Difficulty**: Easy, medium, and hard questions

## Local Storage Features

- **User Data**: Saves user name and email for convenience
- **High Scores**: Tracks and displays the highest score achieved
- **Persistent Data**: User preferences and scores persist across sessions

## Browser Support

- Chrome (latest version)
- Firefox (latest version)
- Safari (latest version)
- Edge (latest version)

## Technical Specifications

- **React Version**: 18.2.0
- **Language**: ES6+ JavaScript
- **Styling**: Pure CSS (no external UI libraries)
- **State Management**: React Hooks (useState, useEffect)
- **HTTP Client**: Fetch API
- **Build Tool**: Create React App

## Performance Features

- **Optimized Rendering**: Efficient React component rendering
- **Lazy Loading**: Questions fetched only when needed
- **Memory Management**: Proper cleanup of timers and event listeners
- **Responsive Design**: Optimized for all screen sizes
## problem faced 
- **API Data Fetching and Error Handling**: Problem Faced:
While fetching questions from the Open Trivia DB API, the application sometimes failed due to network issues or delayed responses. This caused blank screens or application crashes.

Solution:

Implemented proper error handling using try-catch blocks.

Added loading states to show a spinner while data was being fetched.

Displayed user-friendly error messages when the API failed.

Ensured the UI does not break even if the API response is delayed.
- **Form Validation for User Registration**: Problem Faced:
Users could start the quiz without entering valid name or email information, leading to incomplete data in results.

Solution:

Implemented real-time form validation using controlled components.

Added email format validation using regular expressions.

Displayed inline error messages to guide users before submission.
- **Preventing Multiple Answer Submissions**: Problem Faced:
Users could click multiple options rapidly, affecting score calculation.

Solution:

Disabled answer buttons after one selection.

Locked the question state until moving to the next question.

## Future Enhancements

- Question categories selection
- Difficulty level selection
- Multiplayer support
- Leaderboard system
- Question review mode
- Export results functionality

---

**Built with ❤️ using React JS**
