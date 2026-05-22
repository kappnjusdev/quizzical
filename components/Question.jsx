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
  const choices = props.answers.map((ans, index) => {
    const className = clsx(
      "choice-btn",
      !props.isChecked && props.yourAnswer === index && "selected",
      props.isChecked && ans === props.correctAnswer && "correct",
      props.isChecked &&
        props.yourAnswer === index &&
        ans !== props.correctAnswer &&
        "incorrect",
    );
    return (
      <button
        className={className}
        key={index}
        id={props.id}
        onClick={() => props.selectAnswer(props.id, index)}
      >
        {he.decode(ans)}
      </button>
    );
  });

  return (
    <div className="question-wrapper">
      <h3>{props.question}</h3>
      <div className="choice-wrapper">{choices}</div>
    </div>
  );
}
