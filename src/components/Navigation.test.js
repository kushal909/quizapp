import { render } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import quizReducer from "../redux/quizSlice";
import Navigation from "./Navigation";

test("renders navigation", () => {

  const store = configureStore({
    reducer: {
      quiz: quizReducer
    }
  });

  render(
    <Provider store={store}>
      <MemoryRouter>
        <Navigation />
      </MemoryRouter>
    </Provider>
  );

});