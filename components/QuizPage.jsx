import { useState, useEffect } from "react";
import he from "he";
import { nanoid } from "nanoid";
import Question from "./Question";

export default function QuizPage() {
  const [data, setData] = useState(null);
  const [currentQuiz, setCurrentQuiz] = useState(null);
  /**
   * {
        question: ...,
        answers: [...],
        correct_answer: ...,
        your_answer: null, // index between 0-3
        id: nanoid()
      }
   */
  const [isChecked, setIsChecked] = useState(false);

  // derived state
  const score = currentQuiz?.filter(
    (item) => item.answers[item.your_answer] === item.correct_answer,
  ).length;
  console.log("score: ", score);

  useEffect(() => {
    // call trivia API
    fetch(
      "https://opentdb.com/api.php?amount=50&category=31&difficulty=medium&type=multiple",
    )
      .then((response) => response.json())
      .then((data) => {
        // format relevant api data
        const formatted = data.results.map((questionData) => ({
          question: he.decode(questionData.question),
          answers: [
            ...questionData.incorrect_answers,
            questionData.correct_answer,
          ],
          correct_answer: questionData.correct_answer,
          your_answer: null,
          id: nanoid(),
        }));
        // save all api data in state
        setData(formatted);

        // choose 5 random questions for quiz after
        // making API call and setting data state
        setCurrentQuiz(
          [...formatted].sort(() => 0.5 - Math.random()).slice(0, 5),
        );
      });
  }, []);

  if (!data) {
    return <p>Loading...</p>;
  }

  function startNewGame() {
    setCurrentQuiz(() => [...data].sort(() => 0.5 - Math.random()).slice(0, 5));
    setIsChecked((prevCheck) => !prevCheck);
  }

  function selectAnswer(questionId, index) {
    setCurrentQuiz((prevQuiz) =>
      prevQuiz.map((item) =>
        item.id === questionId ? { ...item, your_answer: index } : item,
      ),
    );
  }

  function checkAnswers() {
    setIsChecked((prevChecked) => !prevChecked);
  }

  const quizElements =
    currentQuiz &&
    currentQuiz.map((item) => {
      return (
        <Question
          question={item.question}
          answers={item.answers}
          yourAnswer={item.your_answer}
          correctAnswer={item.correct_answer}
          key={item.id}
          id={item.id}
          selectAnswer={selectAnswer}
          isChecked={isChecked}
        />
      );
    });

  return (
    <>
      <main>
        <section className="quiz">{quizElements}</section>
      </main>
      <footer>
        {isChecked ? (
          <div className="end-game-summary">
            <h4>You scored {score}/5 correct answers</h4>
            <button className="play-again-btn" onClick={startNewGame}>
              Play again
            </button>
          </div>
        ) : (
          <button className="check-answers-btn" onClick={checkAnswers}>
            Check answers
          </button>
        )}
      </footer>
    </>
  );
}
