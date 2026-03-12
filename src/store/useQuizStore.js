import { create } from 'zustand';

export const useQuizStore = create((set, get) => ({
    questions: [],
    score: 0,
    currentIndex: 0,
    ratings: {}, // { questionId: ratingValue }

    setQuestions: (questions) => set({ questions }),

    nextQuestion: () => set((state) => ({ currentIndex: state.currentIndex + 1 })),

    incrementScore: () => set((state) => ({ score: state.score + 1 })),

    resetQuiz: () => set({ score: 0, currentIndex: 0, ratings: {} }),

    rateQuestion: (questionId, rating) => set((state) => ({
        ratings: {
            ...state.ratings,
            [questionId]: rating
        }
    })),

    getAverageRating: () => {
        const ratingsObj = get().ratings;
        const values = Object.values(ratingsObj);
        if (values.length === 0) return 0;
        const sum = values.reduce((acc, val) => acc + val, 0);
        return sum / values.length;
    }
}));
