import { useSelector, useDispatch } from "react-redux";
import { setQuestion } from "../redux/quizSlice";
import "./palette.css";

export default function QuestionPalette() {

  const dispatch = useDispatch();

  const { questions, currentQuestion, answers } = useSelector(
    (state) => state.quiz
  );

  return (

    <div className="palette-container">

      {questions.map((q, index) => {

        const isAnswered = answers[index];
        const isCurrent = currentQuestion === index;

        return (
          <div
            key={index}
            className={`palette-box 
              ${isAnswered ? "answered" : ""}
              ${isCurrent ? "current" : ""}`}
            onClick={() => dispatch(setQuestion(index))}
          >
            {index + 1}
          </div>
        );
      })}

    </div>

  );
}