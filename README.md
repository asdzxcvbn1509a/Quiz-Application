# Quiz Application

A modern, responsive React-based quiz application built with Vite. Test your knowledge with interactive multiple-choice questions and track your score in real-time.

## Features

✨ **Interactive Quiz Experience**
- Multiple-choice questions with instant feedback
- Real-time score tracking
- Beautiful, modern user interface
- Smooth animations and transitions

📱 **Fully Responsive**
- Works seamlessly on desktop, tablet, and mobile devices
- Adaptive layout that scales perfectly on all screen sizes
- Touch-friendly buttons for mobile users

🎨 **Modern Design**
- Gradient background with purple/blue theme
- Clean white cards with shadow effects
- Smooth hover effects and animations
- Professional typography and spacing

🚀 **Built with Modern Technology**
- React with Hooks for state management
- Vite for fast development and optimized builds
- Context API for global state management
- CSS3 with responsive media queries

## Project Structure

```
src/
├── components/
│   ├── Menu.jsx         # Home screen with Start Quiz button
│   ├── Quiz.jsx         # Main quiz component with questions
│   └── Score.jsx        # Results screen with final score
├── data/
│   └── QuestionsData.js # Quiz questions and answers
├── App.jsx              # Main application component
├── App.css              # Global styles and responsive design
├── main.jsx             # React entry point
└── index.css            # Global base styles
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd "Quiz Application"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be optimized and ready for deployment in the `dist/` folder.

## How to Use

1. **Start Menu**: Click the "Start Quiz" button to begin
2. **Answer Questions**: Select your answer from the four options (A, B, C, D)
3. **Track Progress**: See your current question number at the bottom
4. **View Score**: After completing all questions, view your final score
5. **Restart**: Click "Start Quiz Again" to retake the quiz

## Technologies Used

- **React** - UI library with Hooks
- **Vite** - Build tool and dev server
- **JavaScript (ES6+)** - Programming language
- **CSS3** - Styling with animations and media queries
- **Context API** - Global state management

## Features in Detail

### State Management
Uses React Context API to manage:
- Current application state (menu, quiz, score)
- User score
- Current question index

### Quiz Data
Questions are stored in `QuestionsData.js` with:
- Question text (Thai language)
- Four answer options (A, B, C, D)
- Correct answer reference
- Easy to extend with more questions

### Responsive Design
Three responsive breakpoints:
- Desktop (1024px+): Full-size layout
- Tablet (768px-1023px): Optimized card size and spacing
- Mobile (480px-767px): Compact layout with adjusted fonts

## Questions Topic

Current quiz covers **React fundamentals** including:
- React basics and its purpose
- React Hooks (useState, useEffect, useContext)
- JSX concepts
- Props usage
- Virtual DOM

## Future Enhancements

- Add different quiz categories
- User authentication and progress tracking
- Difficulty levels
- Explanation for correct answers
- Leaderboard functionality
- Dark mode theme
- Question timer

## License

This project is open source and available for educational purposes.

## Author

Created as a learning project for React fundamentals.

---

**Happy Quizzing! 🎯**
