import Question from "../components/Question";
import Navigation from "../components/Navigation";
import QuestionPalette from "../components/QuestionPalette";

export default function QuizPage() {

  return (

    <div>

      <QuestionPalette />

      <Question />

      <Navigation />

    </div>

  );
}