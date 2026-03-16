import { createSlice } from "@reduxjs/toolkit";
import questions from "../data/questions.json";

const quizSlice = createSlice({
  name: "quiz",

  initialState: {
    questions,
    currentQuestion: 0,
    answers: []
  },

  reducers: {

    nextQuestion: (state) => {
      if (state.currentQuestion < state.questions.length - 1) {
        state.currentQuestion += 1;
      }
    },

    prevQuestion: (state) => {
      if (state.currentQuestion > 0) {
        state.currentQuestion -= 1;
      }
    },

    selectAnswer: (state, action) => {
      state.answers[state.currentQuestion] = action.payload;
    },

    // ⭐ NEW REDUCER
    setQuestion: (state, action) => {
      state.currentQuestion = action.payload;
    }

  }

});

export const { 
  nextQuestion, 
  prevQuestion, 
  selectAnswer,
  setQuestion   // ⭐ export this
} = quizSlice.actions;

export default quizSlice.reducer;