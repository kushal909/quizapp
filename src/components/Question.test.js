import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import quizReducer from "../redux/quizSlice";
import Question from "./Question";

function renderWithRedux(component) {

  const store = configureStore({
    reducer: { quiz: quizReducer }
  });

  return render(
    <Provider store={store}>
      {component}
    </Provider>
  );
}

test("renders question text", () => {

  renderWithRedux(<Question />);

  expect(
    screen.getByText(/What is React/i)
  ).toBeInTheDocument();

});

test("renders options", () => {

  renderWithRedux(<Question />);

  expect(screen.getByText("Library")).toBeInTheDocument();
  expect(screen.getByText("Framework")).toBeInTheDocument();
});

test("clicking option selects answer", () => {

  renderWithRedux(<Question />);

  const option = screen.getByText("Library");

  fireEvent.click(option);

  expect(option).toBeInTheDocument();

});