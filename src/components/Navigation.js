import { useDispatch } from "react-redux";
import { nextQuestion, prevQuestion } from "../redux/quizSlice";
import { useNavigate } from "react-router-dom";
import "./navigation.css";

export default function Navigation() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="nav-container">

      <button 
        className="nav-btn prev"
        onClick={() => dispatch(prevQuestion())}
      >
        ← Previous
      </button>

      <button 
        className="nav-btn next"
        onClick={() => dispatch(nextQuestion())}
      >
        Next →
      </button>

      <button 
        className="nav-btn submit"
        onClick={() => navigate("/result")}
      >
        Submit
      </button>

    </div>
  );
}