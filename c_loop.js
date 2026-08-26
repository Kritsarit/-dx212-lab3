// c_loop.js

const scores = [72, 88, 95, 60, 81];

let sum = 0;
let max = scores[0]; // กำหนดค่าเริ่มต้นด้วยสมาชิกตัวแรกของ Array
let countOver80 = 0; // ตัวแปรสำหรับนับจำนวนคนที่ได้คะแนน > 80

for (let i = 0; i < scores.length; i++) {
  // 1. คำนวณผลรวม
  sum = sum + scores[i];

  // 2. หาคะแนนสูงสุด (ถ้าพบตัวที่มากกว่าค่า max ปัจจุบัน ให้เปลี่ยนค่า max)
  if (scores[i] > max) {
    max = scores[i];
  }

  // 3. นับจำนวนคนที่ได้คะแนนเกิน 80
  if (scores[i] > 80) {
    countOver80++;
  }
}

const average = sum / scores.length;

// แสดงผลลัพธ์
console.log("รวม:", sum, "เฉลี่ย:", average);
console.log("สูงสุด:", max);
console.log("ได้เกิน 80 คะแนน มี:", countOver80, "คน");
