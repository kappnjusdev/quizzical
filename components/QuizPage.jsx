import { useState, useEffect } from "react";
import he from "he";

export default function QuizPage() {
  const [data, setData] = useState(null);
  const [currentQuiz, setCurrentQuiz] = useState(null);
  /**
   * {
        question: ...,
        answers: [...],
        correct_answer: ...,
      }
   */

  useEffect(() => {
    // call trivia API
    fetch(
      "https://opentdb.com/api.php?amount=10&category=31&difficulty=medium&type=multiple",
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
        }));
        // save all api data in state
        setData(formatted);

        // choose 5 random questions for quiz after
        // making API call and setting data state
        setCurrentQuiz(
          [...formatted].sort(() => 0.5 - Math.random).slice(0, 5),
        );
      });
  }, []);

  if (!data) {
    return <p>Loading...</p>;
  }

  const quizElements =
    currentQuiz &&
    currentQuiz.map((item) => {
      const choices = item.answers.map((ans) => (
        <button className="choice-btn">{he.decode(ans)}</button>
      ));
      return (
        <>
          <h3>{item.question}</h3>
          {choices}
        </>
      );
    });

  return (
    <>
      <main>
        <section className="quiz">{quizElements}</section>
      </main>
    </>
  );
}
