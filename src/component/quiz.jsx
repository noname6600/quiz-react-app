import React, { useState } from 'react';
import Result from './result.jsx';
function Quiz(){

    const initialAnswer = [null, null, null];
    const [userAnswer, setUserAnswer] = useState(initialAnswer);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const selectedAnswer = userAnswer[currentQuestionIndex];
    const [isQuizCompleted,setIsQuizCompleted] = useState(false);
    const questionBank = [
        {
            question: "what is the capital of France?",
            option: ['Paris', 'London', 'Berlin', 'Madrid'],
            answer: 'Paris',
        },
        {
            question: "what is the capital of Japan?",
            option: ['Tokyo', 'Seoul', 'Beijing', 'Bangkok'],
            answer: 'Tokyo',
        } , 
        {   
            question: "what is the capital of India?",
            option: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
            answer: 'New Delhi', 
        }
    ];



    function goToNextQuestion() {
        if (currentQuestionIndex === questionBank.length - 1){
            setIsQuizCompleted(true);
        }
        else{
            setCurrentQuestionIndex(currentQuestionIndex + 1 );
        }
        
    }

       function goToPreviousQuestion() {
        if (currentQuestionIndex > 0)
            setCurrentQuestionIndex(currentQuestionIndex - 1 );
    }


    function handleOptionClick(option) {
        const newUserAnswer = [...userAnswer];
        newUserAnswer[currentQuestionIndex] = option;
        setUserAnswer(newUserAnswer)
    }


    if(isQuizCompleted){
        return <Result userAnswer={userAnswer} questionBank={questionBank} restartQuiz={handleRestart}/>;
    }

    function handleRestart() {
        setUserAnswer(initialAnswer);
        setCurrentQuestionIndex(0);
        setIsQuizCompleted(false);
    }


    return <>   
        <div>  
             <h2>Question {currentQuestionIndex+1}</h2>
             <p className="question">{questionBank[currentQuestionIndex].question}</p>
             {questionBank[currentQuestionIndex].option.map((option) => (
                <button className={"option" + (selectedAnswer === option ? " selected" : "")} onClick={()=>handleOptionClick(option)}> {option}</button>
             ))} 

             <div className="nav-buttons">
                <button onClick={goToPreviousQuestion} disabled={currentQuestionIndex===0}>Previous</button>
                <button onClick={goToNextQuestion} disabled={!selectedAnswer}>
                    {currentQuestionIndex < questionBank.length - 1 ? "Next" : "Finish Quiz"}
                </button>
             </div>
        </div>

    </>
}

export default Quiz;