// b_grade.js

// ฟังก์ชันสำหรับตัดเกรด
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

// ----------------------------------------------------
// การทำงานหลัก (ตามโจทย์)
// ----------------------------------------------------
const score = 82;
const grade = getGrade(score);
console.log(`คะแนน ${score} ได้เกรด ${grade}`);

// ----------------------------------------------------
// ชุดทดสอบขอบเขต (Boundary Testing: 85, 84, 55, 54)
// ----------------------------------------------------
console.log("\n--- ผลการทดสอบ Checkpoint ---");
const testScores = [85, 84, 55, 54];

testScores.forEach((testScore) => {
  console.log(`คะแนน ${testScore} ได้เกรด ${getGrade(testScore)}`);
});
