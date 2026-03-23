const bar = document.getElementById("bar");
window.addEventListener("scroll", () => {
  const el = document.documentElement;
  bar.style.width =
    (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100 + "%";
});
const ham = document.getElementById("ham"),
  mob = document.getElementById("mob");
ham.addEventListener("click", () => {
  ham.classList.toggle("open");
  mob.classList.toggle("open");
});
["m1", "m2", "m3", "m4", "m5"].forEach((id) => {
  document.getElementById(id).addEventListener("click", () => {
    ham.classList.remove("open");
    mob.classList.remove("open");
  });
});

function animateBars(id) {
  const b = document.getElementById(id);
  if (!b) return false;
  if (b.getBoundingClientRect().top < window.innerHeight - 60) {
    b.querySelectorAll(".skill-fill").forEach((f) => {
      f.style.width = f.getAttribute("data-w");
    });
    return true;
  }
  return false;
}

function checkBars() {
  if (animateBars("skillBlock") & animateBars("itSkillBlock"))
    window.removeEventListener("scroll", checkBars);
}
window.addEventListener("scroll", checkBars);
checkBars();
document.getElementById("cForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const btn = this.querySelector(".fsub");
  btn.textContent = "Sending...";
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = "Send Message →";
    btn.disabled = false;
    document.getElementById("fok").style.display = "block";
    this.reset();
  }, 1200);
});

const form = document.querySelector("#cForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const firstName = document.querySelector(".first-name").value;
  const email = document.querySelector(".email").value;
  const theme = document.querySelector(".theme").value;
  const message = document.querySelector(".message").value;

  const text = `
🚀 New client Added:
👤 Name: ${firstName}
📧 Email: ${email}
📌 Theme: ${theme}
💬 Message: ${message}
  `;

  fetch(
    "https://api.telegram.org/bot8479540944:AAFd3rhvAzQkU3npbyPdCEUO9TqZXQzE5Zk/sendMessage",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: "@Dilshodbek_Message",
        text: text,
      }),
    },
  );
});
