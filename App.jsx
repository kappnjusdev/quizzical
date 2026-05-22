import StartPage from "./components/StartPage";
import QuizPage from "./components/QuizPage";
import { useState } from "react";

export default function App() {
  const [beginQuiz, setBeginQuiz] = useState(false);
  function startQuiz() {
    setBeginQuiz((prevState) => !prevState);
    console.log("quiz started!");
  }
  console.log(beginQuiz);
  return (
    <>
      {beginQuiz ? <QuizPage /> : <StartPage startQuiz={() => startQuiz()} />}
    </>
  );
}
