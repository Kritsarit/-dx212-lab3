// script.js

function getGrade(score) {
  if (score >= 85) return "A";
  if (score >= 80) return "B+";
  if (score >= 75) return "B";
  if (score >= 70) return "C+";
  if (score >= 65) return "C";
  if (score >= 60) return "D+";
  if (score >= 55) return "D";
  return "F";
}

const scores = [72, 88, 95, 60, 81];
let text = "";

for (let i = 0; i < scores.length; i++) {
  text += `คะแนน ${scores[i]} = เกรด ${getGrade(scores[i])}\n`;
}

document.getElementById("output").textContent = text;