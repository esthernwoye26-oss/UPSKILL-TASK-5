// === Simple Interactive JavaScript Quiz ===

// Use different data types
let score = 0;                        // number
const totalQuestions = 5;             // constant
let wrongAnswers = [];                // array
let playAgain = true;                 // boolean

do {
  console.clear();
  alert("Welcome to the JavaScript Fundamentals Quiz!");
  const userName = prompt("Enter your name to begin the quiz:");

  alert(`Hello, ${userName}! Let's test your JavaScript knowledge.`);

  // Reset for each replay
  score = 0;
  wrongAnswers = [];

  // Store questions as strings with correct answers
  const questions = [
    {
      question: "Which keyword is used to declare a variable in JavaScript?",
      options: "A. var\nB. let\nC. const\nD. All of the above",
      answer: "d"
    },
    {
      question: "What is the output of typeof null?",
      options: "A. null\nB. object\nC. undefined\nD. string",
      answer: "b"
    },
    {
      question: "Which operator compares both value and type?",
      options: "A. ==\nB. ===\nC. !=\nD. =",
      answer: "b"
    },
    {
      question: "JavaScript is a ________ language.",
      options: "A. Compiled\nB. Assembly\nC. Interpreted\nD. Machine",
      answer: "c"
    },
    {
      question: "True or False: 'const' variables can be reassigned.",
      options: "A. True\nB. False",
      answer: "b"
    }
  ];

  // Ask each question one by one
  for (let i = 0; i < questions.length; i++) {
    let userAnswer = prompt(
      `${questions[i].question}\n\n${questions[i].options}\n\nYour answer (A, B, C, or D):`
    );

    if (!userAnswer) {
      alert("You didn't enter an answer. Moving to the next question.");
      continue;
    }

    userAnswer = userAnswer.toLowerCase();

    // Check answer
    if (userAnswer === questions[i].answer) {
      alert("✅ Correct!");
      score++;
    } else {
      alert("❌ Wrong!");
      wrongAnswers.push(questions[i].question);
    }
  }

  // Show final results
  alert(
    `Quiz Completed!\n\nTotal Questions: ${totalQuestions}\nCorrect: ${score}\nWrong: ${totalQuestions - score}\nScore: ${(score / totalQuestions) * 100}%`
  );

  // Show which questions were wrong
  if (wrongAnswers.length > 0) {
    console.log("You got these questions wrong:");
    wrongAnswers.forEach((q, i) => console.log(`${i + 1}. ${q}`));
  } else {
    console.log("Perfect! You got all the questions right!");
  }

  // Replay option
  let retry = prompt("Would you like to retake the quiz? (yes/no): ");
  if (!retry) retry = "no";
  playAgain = retry.toLowerCase() === "yes";

} while (playAgain);

alert("Thank you for playing! Keep learning JavaScript 🚀");
