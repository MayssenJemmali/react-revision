import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useQuizStore } from '../store/useQuizStore';

const Quiz = () => {
    const {
        questions, setQuestions,
        score, incrementScore,
        currentIndex, nextQuestion,
        resetQuiz, rateQuestion, getAverageRating, ratings
    } = useQuizStore();

    const [loading, setLoading] = useState(true);
    const [selectedOption, setSelectedOption] = useState(null);

    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                const response = await axios.get('http://localhost:3000/questions');
                setQuestions(response.data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching questions:', error);
                setLoading(false);
            }
        };
        if (questions.length === 0) {
            fetchQuestions();
        } else {
            setLoading(false);
        }
    }, [questions.length, setQuestions]);

    if (loading) return <div>Loading questions...</div>;
    if (questions.length === 0) return <div>No questions available. Please add some!</div>;

    const isQuizCompleted = currentIndex >= questions.length;
    const currentQuestion = questions[currentIndex];

    const handleOptionClick = (index) => {
        if (selectedOption !== null) return; // Prevent multiple selections
        setSelectedOption(index);
        if (index === currentQuestion.correctAnswer) {
            incrementScore();
        }
    };

    const handleNext = () => {
        setSelectedOption(null);
        nextQuestion();
    };

    const handleRetake = () => {
        setSelectedOption(null);
        resetQuiz();
    };

    if (isQuizCompleted) {
        const isPerfectScore = score === questions.length;
        return (
            <div style={styles.card}>
                <h2>Quiz completed!</h2>
                <h3 style={{ margin: '20px 0' }}>Score : {score} / {questions.length}</h3>
                <h3 style={{ margin: '20px 0' }}>Rating Average: {getAverageRating()} / 5</h3>

                {!isPerfectScore && (
                    <button onClick={handleRetake} style={styles.button}>Retake</button>
                )}
            </div>
        );
    }

    const currentRating = ratings[currentQuestion.id] || 0;

    return (
        <div style={styles.card}>
            <h3>Take the Quiz</h3>
            <h4 style={{ color: '#1a4e7e', margin: '20px 0' }}>
                Question {currentIndex + 1} / {questions.length}
            </h4>
            <p style={{ fontWeight: 'bold', marginBottom: '20px' }}>{currentQuestion.question}</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                {currentQuestion.options.map((option, index) => {
                    let bgColor = '#f8f9fa';
                    let textColor = '#333';

                    if (selectedOption !== null) {
                        if (index === currentQuestion.correctAnswer) {
                            bgColor = '#d4edda'; // green
                            textColor = '#155724';
                        } else if (index === selectedOption) {
                            bgColor = '#f8d7da'; // red
                            textColor = '#721c24';
                        }
                    }

                    return (
                        <button
                            key={index}
                            onClick={() => handleOptionClick(index)}
                            style={{
                                ...styles.optionButton,
                                backgroundColor: bgColor,
                                color: textColor,
                                cursor: selectedOption !== null ? 'default' : 'pointer',
                            }}
                            disabled={selectedOption !== null}
                        >
                            {option}
                        </button>
                    );
                })}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '20px' }}>
                <span style={{ fontSize: '14px', color: '#666' }}>Rate question :</span>
                <div style={{ display: 'flex', gap: '5px' }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                        <span
                            key={star}
                            onClick={() => rateQuestion(currentQuestion.id, star)}
                            style={{
                                cursor: 'pointer',
                                color: star <= currentRating ? '#ffc107' : '#e4e5e9',
                                fontSize: '20px'
                            }}
                        >
                            ★
                        </span>
                    ))}
                </div>
                <span style={{ fontSize: '14px', color: '#666' }}>({currentRating}/5)</span>
            </div>

            {selectedOption !== null && (
                <button onClick={handleNext} style={{ ...styles.button, width: '100px', marginTop: '20px' }}>
                    Next
                </button>
            )}
        </div>
    );
};

const styles = {
    card: {
        padding: '30px',
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    },
    optionButton: {
        padding: '15px',
        border: '1px solid #dee2e6',
        borderRadius: '4px',
        textAlign: 'center',
        fontWeight: 'bold',
        transition: 'background-color 0.2s'
    },
    button: {
        padding: '10px 20px',
        backgroundColor: '#f1f3f5',
        color: '#333',
        border: '1px solid #ccc',
        borderRadius: '4px',
        cursor: 'pointer',
        fontWeight: 'bold'
    }
};

export default Quiz;
