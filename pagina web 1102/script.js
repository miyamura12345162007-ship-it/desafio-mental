const quizData = [
  { question: "¿Cuánto es 12 × 8?", options: ["96", "108", "88", "98"], answer: "96" },
  { question: "Resuelve: 15 + 27 ÷ 3", options: ["24", "25", "32", "33"], answer: "24" },
  { question: "Si un triángulo tiene lados 3, 4 y 5, es:", options: ["Isósceles", "Equilátero", "Escaleno", "Rectángulo"], answer: "Rectángulo" },
  { question: "¿Cuánto es la raíz cuadrada de 144?", options: ["10", "11", "12", "13"], answer: "12" },
  { question: "¿Cuál es el resultado de 7²?", options: ["42", "47", "49", "56"], answer: "49" },
  { question: "Si 3x = 12, entonces x =", options: ["2", "3", "4", "6"], answer: "4" },
  { question: "¿Qué número falta en la secuencia? 2, 4, 8, 16, …", options: ["18", "20", "24", "32"], answer: "32" },
  { question: "¿Cuánto es 50% de 180?", options: ["80", "85", "90", "100"], answer: "90" },
  { question: "El área de un círculo de radio 7 es (π≈3.14):", options: ["143.6", "153.9", "160", "120"], answer: "153.9" },
  { question: "¿Cuál es el valor de π redondeado a 2 decimales?", options: ["3.12", "3.14", "3.15", "3.16"], answer: "3.14" },
  // ⚡ Aquí puedes seguir agregando hasta 100+ preguntas
];

let currentQuestions = [];
let currentIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestions = quizData.sort(() => Math.random() - 0.5).slice(0, 10);
  currentIndex = 0;
  score = 0;
  showQuestion();
}

function showQuestion() {
  const container = document.getElementById("quiz");
  if (currentIndex < currentQuestions.length) {
    const q = currentQuestions[currentIndex];
    container.innerHTML = `
      <div class="quiz-container">
        <div class="quiz-question"><h3>${q.question}</h3></div>
        <div class="quiz-options">
          ${q.options.map(opt => `<button onclick="checkAnswer('${opt}')">${opt}</button>`).join("")}
        </div>
        <p>Pregunta ${currentIndex + 1} de ${currentQuestions.length}</p>
      </div>`;
  } else {
    container.innerHTML = `
      <div class="quiz-container">
        <h3>¡Quiz terminado!</h3>
        <p class="result">Tu puntaje: ${score} / ${currentQuestions.length}</p>
        <button onclick="startQuiz()">Reintentar</button>
      </div>`;
  }
}

function checkAnswer(selected) {
  if (selected === currentQuestions[currentIndex].answer) {
    score++;
  }
  currentIndex++;
  showQuestion();
}

window.onload = () => {
  if (document.getElementById("quiz")) startQuiz();
};
