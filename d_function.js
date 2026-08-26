 function getGrade(score) {
  let grade;
 if (score >= 85) {
    grade = "A";
  } else if (score >= 80) {
    grade = "B+";
  } else if (score >= 75) {
    grade = "B";
  } else if (score >= 70) {
    grade = "C+";
  } else if (score >= 65) {
    grade = "C";
  } else if (score >= 60) {
    grade = "D+";
  } else if (score >= 55) {
    grade = "D";
  } else {
    grade = "F";
  }

  return grade;
  }


const scores = [72, 88, 95, 60, 81];
for (let i = 0; i < scores.length; i++) {
  console.log(`คะแนน ${scores[i]} = เกรด ${getGrade(scores[i])}`);
}
