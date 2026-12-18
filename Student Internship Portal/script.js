
const internships = [
  {
    id: 1, title: "Web Interface Intern", company: "Triveni Tech", category: "Software",
    mode: "Remote", city: "Work from home", months: 3, stipend: 8000, seats: 4,
    closesIn: 8, posted: 2, color: "#2c6b50",
    skills: ["HTML", "CSS", "JavaScript", "Git"],
    about: "Join a small product team and turn Figma screens into fast, clean web pages used by real customers.",
    tasks: ["Build pages from design files", "Make layouts work on phones", "Fix small bugs every week", "Review code with a mentor"],
    perks: "Certificate, letter of recommendation, flexible hours"
  },
  {
    id: 2, title: "Python Automation Intern", company: "Nirmal Data Works", category: "Data",
    mode: "Hybrid", city: "Dehradun", months: 4, stipend: 10000, seats: 3,
    closesIn: 13, posted: 4, color: "#c4630a",
    skills: ["Python", "SQL", "Excel", "Pandas"],
    about: "Automate boring reports with Python scripts and help the analytics team clean and understand data.",
    tasks: ["Write scripts to clean data", "Prepare weekly reports", "Write SQL queries", "Explain findings in short notes"],
    perks: "Certificate, stipend, chance of a full-time offer"
  },
  {
    id: 3, title: "Product Design Trainee", company: "Aranya Studios", category: "Design",
    mode: "Remote", city: "Work from home", months: 2, stipend: 6000, seats: 2,
    closesIn: 3, posted: 7, color: "#7a3d94",
    skills: ["Figma", "Wireframing", "Typography", "Research"],
    about: "Design mobile app screens for a wellness app and test them with real users.",
    tasks: ["Sketch and wireframe screens", "Create clickable prototypes", "Run quick user tests", "Share designs with developers"],
    perks: "Portfolio project, certificate"
  },
  {
    id: 4, title: "Social Media Associate", company: "Sampark Media", category: "Business",
    mode: "On-site", city: "Haridwar", months: 3, stipend: 5000, seats: 5,
    closesIn: 19, posted: 1, color: "#d4572f",
    skills: ["Communication", "Canva", "Writing", "Social media"],
    about: "Plan posts, write captions and track what works for local brands on Instagram and YouTube.",
    tasks: ["Plan a monthly content calendar", "Design posts in Canva", "Reply to comments", "Report weekly results"],
    perks: "Certificate, live brand projects"
  },
  {
    id: 5, title: "Security Testing Intern", company: "Rudra Secure", category: "Software",
    mode: "Hybrid", city: "Delhi NCR", months: 6, stipend: 12000, seats: 2,
    closesIn: 16, posted: 3, color: "#36589a",
    skills: ["Linux", "Networking", "Python", "Security"],
    about: "Learn how websites get attacked and fixed. You will test sample apps under senior supervision.",
    tasks: ["Scan apps for weak points", "Write clear bug reports", "Practise on Linux servers", "Prepare awareness notes"],
    perks: "Training sessions, certificate, stipend"
  },
  {
    id: 6, title: "Study Content Writer", company: "Tarang Learning", category: "Business",
    mode: "Remote", city: "Work from home", months: 2, stipend: 0, seats: 8,
    closesIn: 0, posted: 9, color: "#b3366b",
    skills: ["Writing", "Research", "English", "Editing"],
    about: "Write simple explanations and practice questions for students preparing for competitive exams.",
    tasks: ["Research topics", "Write notes and MCQs", "Proofread other writers", "Meet weekly deadlines"],
    perks: "Certificate, published by-line"
  },
  {
    id: 7, title: "Backend API Intern", company: "Pahadi Pixels", category: "Software",
    mode: "On-site", city: "Dehradun", months: 3, stipend: 9000, seats: 3,
    closesIn: 24, posted: 5, color: "#1c6b46",
    skills: ["Python", "Flask", "SQL", "Git"],
    about: "Build small APIs for a tourism platform and learn how real backend teams work.",
    tasks: ["Create API endpoints", "Connect to a database", "Write simple tests", "Use Git every day"],
    perks: "Mentor support, certificate, stipend"
  },
  {
    id: 8, title: "Fintech Support Analyst", company: "Setu Fintech", category: "Business",
    mode: "Hybrid", city: "Noida", months: 4, stipend: 7000, seats: 3,
    closesIn: 10, posted: 6, color: "#8a5a00",
    skills: ["Excel", "Communication", "Accounting", "Problem solving"],
    about: "Help the support team solve customer questions about payments and prepare daily summary sheets.",
    tasks: ["Answer customer tickets", "Track issues in Excel", "Prepare daily summaries", "Suggest small improvements"],
    perks: "Certificate, pre-placement interview"
  },
  {
    id: 9, title: "Field Research Assistant", company: "Vistaar Research", category: "Research",
    mode: "On-site", city: "Dehradun", months: 2, stipend: 4000, seats: 2,
    closesIn: -4, posted: 21, color: "#54605a",
    skills: ["Research", "Excel", "Writing", "Communication"],
    about: "Collect survey data from villages and help write a short research report.",
    tasks: ["Conduct surveys", "Enter data", "Write findings", "Support the lead researcher"],
    perks: "Certificate, field experience"
  },
  {
    id: 10, title: "Machine Learning Intern", company: "Nirmal Data Works", category: "Data",
    mode: "Remote", city: "Work from home", months: 6, stipend: 15000, seats: 2,
    closesIn: 28, posted: 8, color: "#c4630a",
    skills: ["Python", "Pandas", "Statistics", "scikit-learn"],
    about: "Train and test simple models that predict crop prices, and compare which one works best.",
    tasks: ["Prepare training data", "Train and compare models", "Write experiment notes", "Present results"],
    perks: "Highest stipend, certificate, mentor"
  }
];

const STAGES = ["Applied", "Screening", "Interview", "Offer"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function load(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value === null ? fallback : value;
  } catch (e) {
    return fallback;
  }
}

function store(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    
  }
}

let applications = load("pk_apps", []);
let savedIds = load("pk_saved", []);
let profile = load("pk_profile", { name: "", phone: "", email: "", college: "", skills: "" });


const state = {
  view: "browse",
  category: "All",
  mode: "All",
  sort: "newest",
  search: "",
  savedOnly: false,
  selectedId: null
};


const $ = (id) => document.getElementById(id);

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function findInternship(id) {
  return internships.find((i) => i.id === id);
}

function findApplication(internshipId) {
  return applications.find((a) => a.internshipId === internshipId);
}

function initials(text) {
  const words = text.split(" ");
  return (words[0][0] + (words[1] ? words[1][0] : "")).toUpperCase();
}

function dateAfter(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

function money(amount) {
  return amount === 0 ? "Unpaid" : `₹${amount.toLocaleString("en-IN")}/mo`;
}

function modeClass(mode) {
  return mode === "Remote" ? "remote" : mode === "On-site" ? "onsite" : "hybrid";
}

function closesText(days) {
  if (days < 0) return "Closed";
  if (days === 0) return "Closes today";
  return `${days} day${days === 1 ? "" : "s"} left`;
}

let toastTimer;
function toast(text) {
  const el = $("toast");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

function profileSkills() {
  return profile.skills
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter((s) => s.length > 0);
}

function matchFor(internship) {
  const mine = profileSkills();
  if (mine.length === 0) return null;

  const have = internship.skills.filter((skill) =>
    mine.some((m) => skill.toLowerCase() === m)
  );
  return {
    percent: Math.round((have.length / internship.skills.length) * 100),
    have: have
  };
}

function matchClass(percent) {
  return percent >= 70 ? "high" : percent >= 35 ? "mid" : "low";
}

function visibleInternships() {
  const q = state.search.trim().toLowerCase();

  const list = internships.filter((i) => {
    if (state.category !== "All" && i.category !== state.category) return false;
    if (state.mode !== "All" && i.mode !== state.mode) return false;
    if (state.savedOnly && !savedIds.includes(i.id)) return false;
    if (q) {
      const text = `${i.title} ${i.company} ${i.skills.join(" ")}`.toLowerCase();
      if (!text.includes(q)) return false;
    }
    return true;
  });

  list.sort((a, b) => {
    if (state.sort === "stipend") return b.stipend - a.stipend;
    if (state.sort === "deadline") {
      const x = a.closesIn < 0 ? 999 : a.closesIn;
      const y = b.closesIn < 0 ? 999 : b.closesIn;
      return x - y;
    }
    if (state.sort === "match") {
      const x = matchFor(a) ? matchFor(a).percent : -1;
      const y = matchFor(b) ? matchFor(b).percent : -1;
      return y - x;
    }
    return a.posted - b.posted;
  });

  return list;
}

function renderChips() {
  const categories = ["All", ...new Set(internships.map((i) => i.category))];
  $("categoryChips").innerHTML = categories
    .map((c) => `<button class="${state.category === c ? "on" : ""}" data-action="category" data-category="${c}">${c}</button>`)
    .join("");
}

function renderList() {
  const list = visibleInternships();
  $("resultText").textContent = `${list.length} internship${list.length === 1 ? "" : "s"}`;

  if (list.length === 0) {
    $("list").innerHTML = `<div class="empty">No internships match your filters.<br>Try clearing the search or the filters.</div>`;
    return;
  }

  $("list").innerHTML = list.map((i) => {
    const m = matchFor(i);
    const closed = i.closesIn < 0;
    const urgent = !closed && i.closesIn <= 4;
    return `
      <div class="row ${state.selectedId === i.id ? "selected" : ""} ${closed ? "closed" : ""}" data-action="select" data-id="${i.id}">
        <div class="tile" style="background-color:${i.color}">${initials(i.company)}</div>
        <div class="row-info">
          <h3>${i.title}</h3>
          <div class="sub">${i.company} · ${i.city}</div>
          <div class="tags">
            <span class="tag ${modeClass(i.mode)}">${i.mode}</span>
            <span class="tag money">${money(i.stipend)}</span>
            <span class="tag">${i.months} months</span>
          </div>
        </div>
        <div class="row-side">
          ${m ? `<span class="match ${matchClass(m.percent)}">${m.percent}% match</span>` : ""}
          <span class="days ${urgent ? "urgent" : ""}">${closesText(i.closesIn)}</span>
          <span class="heart">${savedIds.includes(i.id) ? "♥ Saved" : ""}</span>
        </div>
      </div>`;
  }).join("");
}

function renderDetail() {
  const panel = $("detail");
  const i = findInternship(state.selectedId);

  if (!i) {
    panel.innerHTML = `
      <div class="detail-empty">
        <div class="big">👈</div>
        <p>Select an internship from the list to see full details.</p>
      </div>`;
    return;
  }

  const m = matchFor(i);
  const applied = findApplication(i.id);
  const closed = i.closesIn < 0;
  const saved = savedIds.includes(i.id);

  let applyButton;
  if (applied) {
    applyButton = `<button class="btn primary" disabled>Applied ✓ (${STAGES[applied.stage]})</button>`;
  } else if (closed) {
    applyButton = `<button class="btn primary" disabled>Applications closed</button>`;
  } else {
    applyButton = `<button class="btn primary" data-action="apply" data-id="${i.id}">Apply now</button>`;
  }

  const skillChips = i.skills.map((s) => {
    const have = m && m.have.includes(s);
    return `<span class="skill ${have ? "have" : ""}">${s}</span>`;
  }).join("");

  const matchBox = m
    ? `<div class="match-box">
         <b>You match ${m.have.length} of ${i.skills.length} required skills (${m.percent}%)</b>
         <div class="bar"><div style="width:${m.percent}%"></div></div>
       </div>`
    : `<div class="match-box"><b>Add your skills in My Profile to see how well you match.</b></div>`;

  panel.innerHTML = `
    <button class="close-sheet" data-action="close-sheet">← Back to list</button>
    <div class="detail-head">
      <div class="tile" style="background-color:${i.color}">${initials(i.company)}</div>
      <div>
        <h2>${i.title}</h2>
        <div class="sub">${i.company} · ${i.city}</div>
      </div>
    </div>

    <div class="facts">
      <div class="fact"><span>Stipend</span>${money(i.stipend)}</div>
      <div class="fact"><span>Duration</span>${i.months} months</div>
      <div class="fact"><span>Seats</span>${i.seats}</div>
      <div class="fact"><span>Mode</span>${i.mode}</div>
      <div class="fact"><span>Apply by</span>${dateAfter(i.closesIn)}</div>
      <div class="fact"><span>Status</span>${closesText(i.closesIn)}</div>
    </div>

    ${matchBox}

    <h4>About</h4>
    <p>${i.about}</p>
    <h4>What you will do</h4>
    <ul>${i.tasks.map((t) => `<li>${t}</li>`).join("")}</ul>
    <h4>Skills needed</h4>
    <div class="skills">${skillChips}</div>
    <h4>Perks</h4>
    <p>${i.perks}</p>

    <div class="detail-actions">
      <button class="btn ghost" data-action="save" data-id="${i.id}">${saved ? "♥ Saved" : "♡ Save"}</button>
      ${applyButton}
    </div>`;
}

function selectInternship(id) {
  state.selectedId = id;
  renderList();
  renderDetail();
  $("detail").classList.add("open");
}

function toggleSave(id) {
  if (savedIds.includes(id)) {
    savedIds = savedIds.filter((x) => x !== id);
    toast("Removed from saved");
  } else {
    savedIds.push(id);
    toast("Saved for later");
  }
  store("pk_saved", savedIds);
  renderList();
  renderDetail();
}

function openDrawer(html) {
  $("drawer").innerHTML = html;
  $("drawer").classList.add("open");
  $("backdrop").classList.add("open");
}

function closeDrawer() {
  $("drawer").classList.remove("open");
  $("backdrop").classList.remove("open");
}

function openApply(id) {
  const i = findInternship(id);

  openDrawer(`
    <div class="drawer-top">
      <div>
        <h2>Apply: ${i.title}</h2>
        <div class="sub">${i.company} · ${i.city}</div>
      </div>
      <button class="x-btn" data-action="close-drawer">✕</button>
    </div>

    <form id="applyForm" data-id="${i.id}" novalidate>
      <div class="field"><label>Full name</label><input id="aName" type="text"></div>
      <div class="two">
        <div class="field"><label>Phone</label><input id="aPhone" type="tel" maxlength="10"></div>
        <div class="field"><label>Email</label><input id="aEmail" type="email"></div>
      </div>
      <div class="field">
        <label>When can you start?</label>
        <select id="aStart">
          <option value="">Choose one</option>
          <option>Immediately</option>
          <option>Within 15 days</option>
          <option>After my exams</option>
        </select>
      </div>
      <div class="field">
        <label>Why are you a good fit?</label>
        <textarea id="aNote" rows="5" placeholder="Write a few lines about your skills and interest..."></textarea>
      </div>
      <p class="error" id="applyError"></p>
      <button type="submit" class="btn primary" style="width:100%">Send application</button>
    </form>`);

  $("aName").value = profile.name;
  $("aPhone").value = profile.phone;
  $("aEmail").value = profile.email;
}

function submitApplication(form) {
  const id = Number(form.dataset.id);
  const name = $("aName").value.trim();
  const phone = $("aPhone").value.trim();
  const email = $("aEmail").value.trim();
  const start = $("aStart").value;
  const note = $("aNote").value.trim();
  const error = $("applyError");

  if (name === "") return (error.textContent = "Please enter your name.");
  if (!/^[6-9]\d{9}$/.test(phone)) return (error.textContent = "Enter a valid 10 digit phone number.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return (error.textContent = "Enter a valid email address.");
  if (start === "") return (error.textContent = "Please tell us when you can start.");
  if (note.length < 20) return (error.textContent = "Write at least 20 characters in your answer.");
  if (findApplication(id)) return (error.textContent = "You already applied for this internship.");

  applications.push({
    id: `${Date.now()}-${Math.floor(Math.random() * 100000)}`,
    internshipId: id,
    stage: 0,
    appliedOn: dateAfter(0),
    name, phone, email, start, note
  });
  store("pk_apps", applications);

  const i = findInternship(id);
  openDrawer(`
    <div class="done-box">
      <div class="big">🚀</div>
      <h2>Application sent!</h2>
      <p>Your application for <b>${i.title}</b> at ${i.company} is now on your board in the <b>Applied</b> column.</p>
      <button class="btn primary" data-action="go-board">Open my board</button>
      <button class="btn ghost" style="margin-top:10px;width:100%" data-action="close-drawer">Keep browsing</button>
    </div>`);

  renderAll();
}

function renderBoard() {
  $("board").innerHTML = STAGES.map((stageName, stageIndex) => {
    const inStage = applications.filter((a) => a.stage === stageIndex);

    const cards = inStage.map((a) => {
      const i = findInternship(a.internshipId);
      return `
        <div class="kcard" draggable="true" data-app="${a.id}">
          <h4>${i.title}</h4>
          <div class="sub">${i.company}</div>
          <div class="date">Applied ${a.appliedOn}</div>
          <div class="kactions">
            <button data-action="move" data-app="${a.id}" data-dir="-1" ${a.stage === 0 ? "disabled" : ""}>◀</button>
            <button class="del" data-action="withdraw" data-app="${a.id}">Withdraw</button>
            <button data-action="move" data-app="${a.id}" data-dir="1" ${a.stage === 3 ? "disabled" : ""}>▶</button>
          </div>
        </div>`;
    }).join("");

    return `
      <div class="column" data-stage="${stageIndex}">
        <div class="col-head">${stageName} <span>${inStage.length}</span></div>
        ${cards || `<div class="drop-note">Drop a card here</div>`}
      </div>`;
  }).join("");
}

function moveApplication(appId, newStage) {
  const app = applications.find((a) => a.id === appId);
  if (!app || newStage < 0 || newStage > 3 || app.stage === newStage) return;

  app.stage = newStage;
  store("pk_apps", applications);
  renderAll();
  toast(newStage === 3 ? "🎉 Offer received (demo)" : `Moved to ${STAGES[newStage]}`);
}

function withdraw(appId) {
  if (!confirm("Withdraw this application?")) return;
  applications = applications.filter((a) => a.id !== appId);
  store("pk_apps", applications);
  renderAll();
  toast("Application withdrawn");
}

let draggedId = null;

document.addEventListener("dragstart", (e) => {
  const card = e.target.closest && e.target.closest(".kcard");
  if (!card) return;
  draggedId = card.dataset.app;
  card.classList.add("dragging");
  e.dataTransfer.setData("text/plain", draggedId);
  e.dataTransfer.effectAllowed = "move";
});

document.addEventListener("dragend", () => {
  draggedId = null;
  document.querySelectorAll(".dragging").forEach((el) => el.classList.remove("dragging"));
  document.querySelectorAll(".column.over").forEach((el) => el.classList.remove("over"));
});

document.addEventListener("dragover", (e) => {
  const column = e.target.closest && e.target.closest(".column");
  if (!column || draggedId === null) return;
  e.preventDefault();
  document.querySelectorAll(".column.over").forEach((el) => el.classList.remove("over"));
  column.classList.add("over");
});

document.addEventListener("drop", (e) => {
  const column = e.target.closest && e.target.closest(".column");
  if (!column || draggedId === null) return;
  e.preventDefault();
  moveApplication(draggedId, Number(column.dataset.stage));
});

function fillProfileForm() {
  $("pName").value = profile.name;
  $("pPhone").value = profile.phone;
  $("pEmail").value = profile.email;
  $("pCollege").value = profile.college;
  $("pSkills").value = profile.skills;
  renderSkillPreview();
}

function renderSkillPreview() {
  const skills = $("pSkills").value.split(",").map((s) => s.trim()).filter((s) => s);
  $("skillPreview").innerHTML = skills.length
    ? skills.map((s) => `<span class="skill have">${escapeHtml(s)}</span>`).join("")
    : `<span class="hint" style="margin:0">Your skills will appear here.</span>`;
}

function saveProfile() {
  const name = $("pName").value.trim();
  const phone = $("pPhone").value.trim();
  const email = $("pEmail").value.trim();
  const college = $("pCollege").value.trim();
  const skills = $("pSkills").value.trim();
  const error = $("profileError");

  if (name === "") return (error.textContent = "Please enter your name.");
  if (phone !== "" && !/^[6-9]\d{9}$/.test(phone)) return (error.textContent = "Phone must be 10 digits.");
  if (email !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return (error.textContent = "Enter a valid email.");

  error.textContent = "";
  profile = { name, phone, email, college, skills };
  store("pk_profile", profile);
  renderAll();
  toast("Profile saved");
}

function profileStrength() {
  const fields = [profile.name, profile.phone, profile.email, profile.college, profile.skills];
  const filled = fields.filter((f) => f && f.trim() !== "").length;
  return Math.round((filled / fields.length) * 100);
}

const pageText = {
  browse: ["Find your internship", "Pick a role, check the details and apply in a minute."],
  board: ["My application board", "Track every application from Applied to Offer."],
  profile: ["My profile", "Keep your details and skills up to date."]
};

function renderHeader() {
  let [title, sub] = pageText[state.view];

  if (state.view === "browse" && profile.name) {
    title = `Namaste, ${profile.name.split(" ")[0]} 👋`;
  }
  $("pageTitle").textContent = title;
  $("pageSub").textContent = sub;
  $("avatar").textContent = profile.name ? initials(profile.name) : "?";

  const strength = profileStrength();
  $("meterFill").style.width = strength + "%";
  $("meterText").textContent = strength === 100 ? "Profile complete 🎉" : `${strength}% complete`;
  $("boardCount").textContent = applications.length;
}

function showView(name) {
  state.view = name;
  ["browse", "board", "profile"].forEach((v) => {
    $("view-" + v).hidden = v !== name;
  });
  document.querySelectorAll(".menu-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === name);
  });
  closeDrawer();
  renderAll();
  window.scrollTo(0, 0);
}

function renderAll() {
  renderHeader();
  renderChips();
  renderList();
  renderDetail();
  renderBoard();
}

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-action]");
  if (!el) return;

  const action = el.dataset.action;
  const id = Number(el.dataset.id);

  if (action === "view") showView(el.dataset.view);
  else if (action === "category") { state.category = el.dataset.category; renderChips(); renderList(); }
  else if (action === "mode") {
    state.mode = el.dataset.mode;
    document.querySelectorAll("#modeSeg button").forEach((b) => b.classList.toggle("on", b === el));
    renderList();
  }
  else if (action === "select") selectInternship(id);
  else if (action === "close-sheet") $("detail").classList.remove("open");
  else if (action === "save") toggleSave(id);
  else if (action === "apply") openApply(id);
  else if (action === "close-drawer") closeDrawer();
  else if (action === "go-board") showView("board");
  else if (action === "move") {
    const app = applications.find((a) => a.id === el.dataset.app);
    if (app) moveApplication(app.id, app.stage + Number(el.dataset.dir));
  }
  else if (action === "withdraw") withdraw(el.dataset.app);
});

document.addEventListener("submit", (e) => {
  e.preventDefault();
  if (e.target.id === "applyForm") submitApplication(e.target);
  if (e.target.id === "profileForm") saveProfile();
});

$("search").addEventListener("input", (e) => { state.search = e.target.value; renderList(); });
$("sort").addEventListener("change", (e) => { state.sort = e.target.value; renderList(); });
$("savedOnly").addEventListener("change", (e) => { state.savedOnly = e.target.checked; renderList(); });
$("pSkills").addEventListener("input", renderSkillPreview);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeDrawer();
    $("detail").classList.remove("open");
  }
});

fillProfileForm();
renderAll();
if (window.innerWidth > 900) {
  state.selectedId = visibleInternships()[0].id;
  renderList();
  renderDetail();
}
