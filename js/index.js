"use strict";

import { TIMER_START, QUESTIONS_URL } from "./config.js";
import { shuffleArray } from "./utils.js";

let questions = [];
let current = 0;
let correctCount = 0;
let wrongCount = 0;
let timeLeft = TIMER_START;
let timerId;

async function loadQuestions() 
{
  try 
  {
    const response = await fetch(QUESTIONS_URL);
    questions = await response.json();
    questions = shuffleArray(questions);
    startGame();
  } catch (err) 
  {
    document.getElementById("expr").textContent = "Не вдалося завантажити питання!";
    console.error(err);
  }
}

function startTimer() 
{
  document.getElementById("timer").textContent = timeLeft;
  timerId = setInterval(() => 
  {
    timeLeft--;
    document.getElementById("timer").textContent = timeLeft;
    if (timeLeft <= 0) 
    {
      clearInterval(timerId);
      endGame();
    }
  }, 1000);
}

function showQuestion() 
{
  if (current >= questions.length) 
  {
    endGame();
    return;
  }
  const q = questions[current];
  document.getElementById("expr").textContent = `Вираз: ${q.expr}`;
  document.getElementById("answer").value = "";
  document.getElementById("result").textContent = "";
}

function checkAnswer() 
{
  const user = document.getElementById("answer").value.trim();
  const correct = questions[current].correct;
  if (user === correct) 
  {
    correctCount++;
    document.getElementById("result").textContent = "✅ Правильно!";
  } 
  else 
  {
    wrongCount++;
    document.getElementById("result").textContent =
      `❌ Неправильно! Правильна: ${correct}`;
  }
  document.getElementById("correctCount").textContent = correctCount;
  document.getElementById("wrongCount").textContent = wrongCount;
  current++;
  if (current < questions.length) 
  {
    setTimeout(showQuestion, 1200);
  } 
  else 
  {
    endGame();
  }
}

function endGame() 
{
  clearInterval(timerId);
  document.getElementById("expr").textContent = "Гру завершено!";
  document.getElementById("result").innerHTML = `
    🏁 Результат:<br>
    ✅ Правильних: ${correctCount}<br>
    ❌ Помилок: ${wrongCount}
  `;
  document.querySelector("input").style.display = "none";
  document.querySelector("button").style.display = "none";
}

function startGame() 
{
  showQuestion();
  startTimer();
}

document.getElementById("checkBtn").addEventListener("click", checkAnswer);
document.getElementById("answer").addEventListener("keydown", (e) => {
  if (e.key === "Enter") 
  {
    checkAnswer();
  }
});

loadQuestions();