function Result({userAnswer,questionBank,restartQuiz}) {

    function calculateScore() {
        let finalScore = 0;
        userAnswer.forEach((answer, index) => {
            if (answer === questionBank[index].answer) {
                finalScore++;
            }
        })
        return finalScore;
    }

    const score = calculateScore();
    return (
        <div>
            <h2>Quiz Completed!</h2>
            <p>Your score : {score}/{questionBank.length} </p>
            <button className="restart-button" onClick={restartQuiz}>Restart</button>
        </div>
    );
}
export default Result;