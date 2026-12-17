import he from "he";
import { clsx } from "clsx";

/**
 * props:
 * - question: str
   - answers: str[]
   - yourAnswer: num (init to null, index 0-3)
   - correctAnswer: str
   - key: nanoid()
   - id: nanoid()
   - selectAnswer(): callback fn
   - isChecked: boolean
 */
export default function Question(props) {
  const headingId = `${props.id}-heading`;
  const isAnswered = props.yourAnswer !== null;
  const answeredCorrectly =
    isAnswered && props.answers[props.yourAnswer] === props.correctAnswer;

  const choices = props.answers.map((ans, index) => {
    const isCorrect = ans === props.correctAnswer;
    const isSelected = props.yourAnswer === index;
    const isIncorrectPick = props.isChecked && isSelected && !isCorrect;

    const className = clsx(
      "choice-btn",
      !props.isChecked && isSelected && "selected",
      props.isChecked && isCorrect && "correct",
      isIncorrectPick && "incorrect",
    );

    // Text announced with the answer so state is not conveyed by colour alone
    let stateNote = "";
    if (props.isChecked && isCorrect) {
      stateNote = isSelected ? " (your answer, correct)" : " (correct answer)";
    } else if (isIncorrectPick) {
      stateNote = " (your answer, incorrect)";
    }

    return (
      <button
        type="button"
        className={className}
        key={index}
        onClick={() => props.selectAnswer(props.id, index)}
        disabled={props.isChecked}
        aria-pressed={isSelected}
      >
        {he.decode(ans)}
        {stateNote && <span className="sr-only">{stateNote}</span>}
        {props.isChecked && (isCorrect || isIncorrectPick) && (
          <span aria-hidden="true">{isCorrect ? " ✓" : " ✗"}</span>
        )}
      </button>
    );
  });

  let resultText = null;
  if (props.isChecked) {
    const correctText = he.decode(props.correctAnswer);
    if (answeredCorrectly) {
      resultText = "Correct!";
    } else if (isAnswered) {
      resultText = `Incorrect. The correct answer is ${correctText}.`;
    } else {
      resultText = `Not answered. The correct answer is ${correctText}.`;
    }
  }

  return (
    <div className="question-wrapper">
      <h2 id={headingId}>{props.question}</h2>
      <div className="choice-wrapper" role="group" aria-labelledby={headingId}>
        {choices}
      </div>
      {resultText && <p className="result-text">{resultText}</p>}
    </div>
  );
}
