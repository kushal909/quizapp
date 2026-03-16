import { render } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import quizReducer from "../redux/quizSlice";
import Result from "./Result";

test("renders result component", () => {

  const store = configureStore({
    reducer: {
      quiz: quizReducer
    }
  });

  render(
    <Provider store={store}>
      <Result />
    </Provider>
  );

});