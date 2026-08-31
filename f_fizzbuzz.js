// กำหนดวันเกิดของคุณที่นี่ (เช่น วันที่ 21)
const myBirthday = 12;

for (let i = 1; i <= 50; i++) {

  // 1. เช็ควันเกิดก่อนเป็นอันดับแรกสุด
  if (i === myBirthday) {
    console.log("วันเกิดฉัน!");
  } 
  // 2. เช็คกรณีหารลงตัวทั้ง 3 และ 5
  else if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } 
  // 3. เช็คกรณีหาร 3 ลงตัว
  else if (i % 3 === 0) {
    console.log("Fizz");
  } 
  // 4. เช็คกรณีหาร 5 ลงตัว
  else if (i % 5 === 0) {
    console.log("Buzz");
  } 
  // 5. หากไม่ตรงเงื่อนไขใดเลย ให้พิมพ์ตัวเลข
  else {
    console.log(i);
  }

}