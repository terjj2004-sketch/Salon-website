// ------------------- APPOINTMENT CONFIRMATION -------------------
document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector(".book-form");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // جمع البيانات
      const name = document.getElementById("name").value;
      const phone = document.getElementById("phone").value;
      const service = document.getElementById("service").value;
      const date = document.getElementById("date").value;
      const time = document.getElementById("time").value;

      // رسالة التأكيد
      const message = 
`Dear ${name},
Your appointment for ${service} on ${date} at ${time}
has been successfully booked!

We will contact you at ${phone} for confirmation 💖`;

      alert(message);

// هنا نضيف القلوب ❤️
showHearts();

form.reset();
    });
  }
});
function showHearts() {
  const heart = document.createElement("div");
  heart.classList.add("hearts");
  heart.innerHTML = "❤️";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 2000);
}
// ---------- Popup for Appointment Details ----------

document.addEventListener("DOMContentLoaded", () => {
  const rows = document.querySelectorAll(".appointments-table tbody tr");
  const popup = document.getElementById("popup");
  const popupText = document.getElementById("popupText");
  const closeBtn = document.getElementById("closeBtn");

  rows.forEach(row => {
    row.addEventListener("click", () => {
      let data = row.querySelectorAll("td");

      popupText.innerHTML = `
        <strong>Date:</strong> ${data[1].innerText}<br>
        <strong>Time:</strong> ${data[2].innerText}<br>
        <strong>Service:</strong> ${data[3].innerText}<br>
        <strong>Employee:</strong> ${data[4].innerText}<br>
        <strong>Status:</strong> ${data[5].innerText}
      `;

      popup.style.display = "flex";
    });
  });

  closeBtn.addEventListener("click", () => {
    popup.style.display = "none";
  });

  popup.addEventListener("click", (e) => {
    if (e.target === popup) popup.style.display = "none";
  });
});
// -------- Mood Emoji Indicator by Status ---------

document.addEventListener("DOMContentLoaded", () => {
  const rows = document.querySelectorAll(".appointments-table tbody tr");

  rows.forEach(row => {
    let statusCell = row.querySelectorAll("td")[5];
    let status = statusCell.innerText.trim().toLowerCase();

    let emoji = "";

    if (status === "completed") emoji = "💖";
    else if (status === "canceled") emoji = "💔";
    else emoji = "⏳";

    statusCell.innerHTML += ` <span class="status-emoji">${emoji}</span>`;
  });
});


