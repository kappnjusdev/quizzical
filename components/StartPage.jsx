export default function StartPage(props) {
  return (
    <main>
      <header>
        <h1>Quizzical</h1>
        <h2>Ready to test your anime & manga knowledge?</h2>
        <button className="start-quiz-btn" onClick={props.startQuiz}>
          Start quiz
        </button>
      </header>
    </main>
  );
}
