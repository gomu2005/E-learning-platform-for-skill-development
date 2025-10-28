
const params = new URLSearchParams(window.location.search);
const course = params.get("course");

const quizzes = {
  htmlcss: [
    {
      q: "What does HTML stand for?",
      options: ["HyperText Markup Language", "Hyper Tool Markup Language", "Home Text Markup Language"],
      correct: 0
    },
    {
      q: "Which tag is used to link CSS?",
      options: ["<link>", "<style>", "<script>"],
      correct: 0
    }
  ],
  javascript: [
    {
      q: "Which keyword declares a variable?",
      options: ["var", "make", "set"],
      correct: 0
    },
    {
      q: "What does DOM stand for?",
      options: ["Document Object Model", "Data Object Method", "Digital Object Map"],
      correct: 0
    }
  ]
};

const container = document.getElementById("quiz-container");
const quiz = quizzes[course] || [];
let html = "";

quiz.forEach((item, index) => {
  html += `<div class="question"><h3>${item.q}</h3>`;
  item.options.forEach((opt, i) => {
    html += `<label><input type="radio" name="q${index}" value="${i}"> ${opt}</label><br>`;
  });
  html += "</div>";
});

container.innerHTML = html;

document.getElementById("submit-btn").addEventListener("click", () => {
  let score = 0;
  quiz.forEach((q, i) => {
    const selected = document.querySelector(`input[name='q${i}']:checked`);
    if (selected && Number(selected.value) === q.correct) score++;
  });

  document.getElementById("result").textContent = `You scored ${score}/${quiz.length}`;
  localStorage.setItem(`${course}-score`, score);
});
