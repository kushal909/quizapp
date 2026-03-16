import { useSelector, useDispatch } from "react-redux";
import { selectAnswer } from "../redux/quizSlice";
import "./question.css";

export default function Question() {

  const dispatch = useDispatch();

  const { questions, currentQuestion, answers } = useSelector(
    (state) => state.quiz
  );

  const question = questions[currentQuestion];

  return (
    <div className="quiz-container">
      <div className="quiz-card">
        <div className="question-number">
          Question {currentQuestion + 1} / {questions.length}
        </div>
        <h2 className="question-text">
          {question.question}
        </h2>
        <div className="options-container">
          {question.options.map((option, index) => {
            const selected = answers[currentQuestion] === option;
            return (
              <button
                key={index}
                className={`option-btn ${selected ? "selected" : ""}`}
                onClick={() => dispatch(selectAnswer(option))}
              >
                <span className="option-letter">
                  {String.fromCharCode(65 + index)}
                </span>

                {option}
              </button>
            );
          })}
        </div>

      </div>

    </div>
  );
}