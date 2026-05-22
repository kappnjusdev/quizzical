export default function StartPage(props) {
  return (
    <header>
      <h1>Quizzical</h1>
      <h2>Some description if needed</h2>
      <button className="start-quiz-btn" onClick={props.startQuiz}>
        Start quiz
      </button>
    </header>
  );
}
