import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ManageQuestions from './pages/ManageQuestions';
import Quiz from './pages/Quiz';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/home" element={<Home />} />
          <Route path="/quizz/add" element={<ManageQuestions />} />
          <Route path="/quizz" element={<Quiz />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
