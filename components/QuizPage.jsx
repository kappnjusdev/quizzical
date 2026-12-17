import { useState, useEffect, useRef } from "react";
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
  const [loadError, setLoadError] = useState(false);
  const headingRef = useRef(null);
  const summaryRef = useRef(null);

  // derived state
  const score = currentQuiz?.filter(
    (item) => item.answers[item.your_answer] === item.correct_answer,
  ).length;

  useEffect(() => {
    // call trivia API
    fetch(
      "https://opentdb.com/api.php?amount=50&category=31&difficulty=medium&type=multiple",
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        return response.json();
      })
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
      })
      .catch(() => setLoadError(true));
  }, []);

  // Move focus to the page heading when the quiz opens so keyboard and
  // screen reader users land at the start of the content
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  // After checking answers, move focus to the score, because the
  // "Check answers" button is removed from the page at that point
  useEffect(() => {
    if (isChecked) {
      summaryRef.current?.focus();
    }
  }, [isChecked]);

  function startNewGame() {
    setCurrentQuiz(() => [...data].sort(() => 0.5 - Math.random()).slice(0, 5));
    setIsChecked(false);
    headingRef.current?.focus();
  }

  function selectAnswer(questionId, index) {
    setCurrentQuiz((prevQuiz) =>
      prevQuiz.map((item) =>
        item.id === questionId ? { ...item, your_answer: index } : item,
      ),
    );
  }

  function checkAnswers() {
    setIsChecked(true);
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
        <h1 className="sr-only" tabIndex={-1} ref={headingRef}>
          Quizzical: anime and manga quiz
        </h1>
        {loadError ? (
          <p role="alert">
            Sorry, the questions could not be loaded. Please refresh the page to
            try again.
          </p>
        ) : !data ? (
          <p role="status">Loading questions...</p>
        ) : (
          <div className="quiz">{quizElements}</div>
        )}
      </main>
      {data && (
        <footer>
          {isChecked ? (
            <div className="end-game-summary">
              <h2 tabIndex={-1} ref={summaryRef}>
                You scored {score}/5 correct answers
              </h2>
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
      )}
    </>
  );
}
