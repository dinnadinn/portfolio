// 1) สร้างรายการของที่ชอบจาก array
const likes = ["เบอร์เกอร์", "บาสเกตบอล", "วาดรูป"];
const list = document.querySelector("#likes");
for (const like of likes) {
  const li = document.createElement("li");
  li.textContent = like;
  list.append(li);
}
console.log("จำนวนรายการ:", list.children.length);

// 2) ปุ่มเปลี่ยนคำทักทาย วนไปทีละคำ

const greetings = [
  "สวัสดี ฉันชื่อดิน",
  "ยินดีที่ได้รู้จักนะ",
  "ฝากติดตามผลงานด้วย"
];
let index = 0;
const greeting = document.querySelector("#greeting");
const greetBtn = document.querySelector("#greetBtn");
greetBtn.addEventListener("click", function () {
  index = index + 1;
  if (index === greetings.length) {
    index = 0;
  }
  greeting.textContent = greetings[index];
  console.log("index:", index);
});

// 3) ปุ่มสลับธีมกลางวัน / กลางคืน
const card = document.querySelector("#card");
const themeBtn = document.querySelector("#themeBtn");
themeBtn.addEventListener("click", function () {
  card.classList.toggle("night");
});