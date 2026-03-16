import { render } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import quizReducer from "../redux/quizSlice";
import QuestionPalette from "./QuestionPalette";

test("renders question palette", () => {

  const store = configureStore({
    reducer: {
      quiz: quizReducer
    }
  });

  render(
    <Provider store={store}>
      <QuestionPalette />
    </Provider>
  );

});