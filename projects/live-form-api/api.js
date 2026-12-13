const API_URL =
  "https://jsonplaceholder.typicode.com/users";
const statusText = document.querySelector(".status");
const userList = document.querySelector("#user-list");
const reloadButton = document.querySelector("#reload");

function makeCard(user) {
  const card = document.createElement("div");
  card.classList.add("card");
  const name = document.createElement("h3");
  name.textContent = user.name;
  const mail = document.createElement("p");
  mail.textContent = "อีเมล: " + user.email;
  const city = document.createElement("p");
  city.textContent = "เมือง: " + user.address.city;
  const company = document.createElement("p");
  company.textContent = "บริษัท: " + user.company.name;
  card.append(name, mail, city, company);
  card.addEventListener("mouseover", function () {
    card.classList.add("highlight");
  });
  card.addEventListener("mouseout", function () {
    card.classList.remove("highlight");
  });
  return card;
}
async function loadUsers() {
  statusText.textContent = "กำลังโหลด...";
  userList.textContent = "";
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error("โหลดไม่สำเร็จ: " +
        response.status);
    }
    const users = await response.json();
    for (const user of users) {
      userList.append(makeCard(user));
    }
    statusText.textContent = `พบ ${users.length} คน`;
  } catch (error) {
    console.log(error.message);
    statusText.textContent =
      "โหลดข้อมูลไม่สำเร็จ ลองใหม่อีกครั้ง";
  }
}

reloadButton.addEventListener("click", loadUsers);

loadUsers();