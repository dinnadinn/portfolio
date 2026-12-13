const form = document.querySelector("#club-form");
const nickname = document.querySelector("#nickname");
const email = document.querySelector("#email");
const club = document.querySelector("#club");
const bio = document.querySelector("#bio");
const bioCount = document.querySelector("#bio-count");
const result = document.querySelector("#result");

function showError(input, message) {
  const box =
    document.querySelector(`#${input.id}-error`);
  box.textContent = message;
  input.classList.add("is-invalid");
  input.classList.remove("is-valid");
}

function showOk(input) {
  const box =
    document.querySelector(`#${input.id}-error`);
  box.textContent = "";
  input.classList.add("is-valid");
  input.classList.remove("is-invalid");
}
function checkNickname() {
  const value = nickname.value.trim();
  if (value.length < 2 || value.length > 20) {
    showError(nickname, "ชื่อเล่นต้องมี 2–20 ตัวอักษร");
    return false;
  }
  showOk(nickname);
  return true;
}
/* AI ช่วย #1: checkEmail ใช้ indexOf ตามที่ AI เสนอ
   แก้เอง: เพิ่ม dot < last ("." ห้ามอยู่ท้ายสุด)
   และใช้ข้อความผิดของรายวิชา */
function checkEmail() {
  const value = email.value;
  const at = value.indexOf("@");
  const dot = value.lastIndexOf(".");
  const last = value.length - 1;
  if (at > 0 && dot > at + 1 && dot < last) {
    showOk(email);
    return true;
  }
  showError(email, "อีเมลต้องมี @ และ .");
  return false;
}

// (บรรทัด 34–50 ถูกซ่อนในรูป น่าจะเป็น function checkEmail())

function checkClub() {
  if (club.value === "") {
    showError(club, "กรุณาเลือกชมรม");
    return false;
  }
  showOk(club);
  return true;
}

function checkBio() {
  const length = bio.value.length;
  bioCount.textContent = `${length}/100`;
  if (length > 100) {
    showError(bio, "แนะนำตัวได้ไม่เกิน 100 ตัวอักษร");
    return false;
  }
  showOk(bio);
  return true;
}

nickname.addEventListener("input", checkNickname);
email.addEventListener("input", checkEmail);
club.addEventListener("change", checkClub);
bio.addEventListener("input", checkBio);

function clearMarks() {
  const fields = [nickname, email, club, bio];
  for (const field of fields) {
    field.classList.remove("is-valid", "is-invalid");
  }
  bioCount.textContent = "0/100";
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const okName = checkNickname();
  const okEmail = checkEmail();
  const okClub = checkClub();
  const okBio = checkBio();
  if (okName && okEmail && okClub && okBio) {
    const who = nickname.value.trim();
    const where = club.value;
    result.textContent =
      `สมัครสำเร็จ! ยินดีต้อนรับ ${who} สู่${where}`;
    form.reset();
    clearMarks();
  } else {
    result.textContent = "";
  }
});