const themeBtn = document.getElementById("themeBtn");
const copyBtn = document.getElementById("copyBtn");
const moreBtn = document.querySelector(".more-btn");
const details = document.querySelector(".details");

function setTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
}

// remember the theme after refresh
try {
  setTheme(localStorage.getItem("theme") === "dark");
} catch (e) {
  setTheme(false);
}

themeBtn.addEventListener("click", function () {
  const isDark = !document.body.classList.contains("dark");
  setTheme(isDark);
  try {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  } catch (e) {
    // storage blocked, ignore
  }
});

// show / hide project details
moreBtn.addEventListener("click", function () {
  const isOpen = details.classList.toggle("open");
  moreBtn.textContent = isOpen ? "Hide details" : "Show details";
  moreBtn.setAttribute("aria-expanded", isOpen);
});

copyBtn.addEventListener("click", function () {
  const email = document.getElementById("email").textContent;

  navigator.clipboard.writeText(email)
    .then(function () {
      copyBtn.textContent = "Copied!";
    })
    .catch(function () {
      copyBtn.textContent = "Copy failed";
    })
    .finally(function () {
      setTimeout(function () {
        copyBtn.textContent = "Copy";
      }, 1500);
    });
});

document.getElementById("year").textContent = new Date().getFullYear();
