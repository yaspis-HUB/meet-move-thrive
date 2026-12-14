// Meet.Move.Thrive — interactive features
// Add your real contact email below before publishing.
const CONTACT_EMAIL = "hello@example.com";

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

document.getElementById("year").textContent = new Date().getFullYear();

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

// Event category filters
const filterButtons = document.querySelectorAll(".filter-button");
const eventCards = document.querySelectorAll(".event-card");
function updateEventFilter(category) {
  let visible = 0;
  eventCards.forEach(card => {
    const show = category === "all" || card.dataset.category === category;
    card.hidden = !show;
    if (show) visible++;
  });
  document.getElementById("eventCount").textContent = `${visible} ${visible === 1 ? "activity" : "activities"}`;
}
filterButtons.forEach(button => button.addEventListener("click", () => {
  filterButtons.forEach(item => item.classList.toggle("active", item === button));
  updateEventFilter(button.dataset.filter);
}));

// Save interested events in this browser (localStorage)
function getSavedEvents() {
  try { return JSON.parse(localStorage.getItem("mmtSavedEvents") || "[]"); }
  catch { return []; }
}
function renderSavedEvents() {
  const saved = getSavedEvents();
  document.querySelectorAll(".save-event").forEach(button => {
    const isSaved = saved.includes(button.dataset.event);
    button.classList.toggle("saved", isSaved);
    button.innerHTML = isSaved ? 'Saved <span>✓</span>' : 'I\'m interested <span>＋</span>';
  });
  document.getElementById("savedSummary").textContent = saved.length
    ? `Saved on this device: ${saved.join(", ")}.`
    : "No activities saved yet.";
}
document.querySelectorAll(".save-event").forEach(button => button.addEventListener("click", () => {
  const saved = getSavedEvents();
  const name = button.dataset.event;
  const next = saved.includes(name) ? saved.filter(item => item !== name) : [...saved, name];
  localStorage.setItem("mmtSavedEvents", JSON.stringify(next));
  renderSavedEvents();
  showToast(next.includes(name) ? "Activity saved on this device." : "Activity removed.");
}));
renderSavedEvents();

// Demo membership form — stores entries only in the current browser.
document.getElementById("joinForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const member = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    joinedAt: new Date().toISOString()
  };
  let members = [];
  try { members = JSON.parse(localStorage.getItem("mmtMembers") || "[]"); } catch {}
  if (members.some(item => item.email.toLowerCase() === member.email.toLowerCase())) {
    document.getElementById("joinMessage").textContent = "That email is already on this device's demo member list.";
    return;
  }
  members.push(member);
  localStorage.setItem("mmtMembers", JSON.stringify(members));
  document.getElementById("joinMessage").textContent = `Thanks, ${member.name}! Your demo sign-up is saved on this device.`;
  form.reset();
});

// Contact form prepares an email in the visitor's email application.
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const subject = encodeURIComponent(`Meet.Move.Thrive — ${data.get("subject")}`);
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nTopic: ${data.get("subject")}\n\n${data.get("message")}`
  );
  if (CONTACT_EMAIL === "hello@example.com") {
    document.getElementById("contactMessageStatus").textContent =
      "Demo only: open script.js and replace hello@example.com with your real contact email.";
    showToast("Add your real email address in script.js.");
    return;
  }
  document.getElementById("contactMessageStatus").textContent = "Your email app should open with the message ready to send.";
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});
