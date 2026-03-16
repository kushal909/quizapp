import { useSelector } from "react-redux";

export default function Result() {

  const { questions, answers } = useSelector((state) => state.quiz);

  let score = 0;

  questions.forEach((q, i) => {
    if (q.answer === answers[i]) {
      score++;
    }
  });

  return (
    <div>

      <h1>Result</h1>

      <h2>
        Score: {score} / {questions.length}
      </h2>

    </div>
  );
}