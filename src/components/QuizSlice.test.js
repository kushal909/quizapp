import quizReducer, {
  nextQuestion,
  prevQuestion,
  selectAnswer
} from "../redux/quizSlice";

const initialState = {
  questions: [{}, {}, {}],
  currentQuestion: 0,
  answers: []
};

test("nextQuestion increments index", () => {

  const state = quizReducer(initialState, nextQuestion());

  expect(state.currentQuestion).toBe(1);

});

test("prevQuestion decrements index", () => {

  const state = quizReducer(
    { ...initialState, currentQuestion: 2 },
    prevQuestion()
  );

  expect(state.currentQuestion).toBe(1);

});

test("selectAnswer stores answer", () => {

  const state = quizReducer(
    initialState,
    selectAnswer("Library")
  );

  expect(state.answers[0]).toBe("Library");

});