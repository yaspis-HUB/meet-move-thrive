// Meet.Move.Thrive — interactive features
// Add your real contact email below before publishing.
// Supabase connection
const SUPABASE_URL = 
"https://dfjcymepyiyxiqaeocfe.supabase.co";
const SUPABASE_ANON_KEY = 
"sb_publishable_ituXaEwaiyJlaC_om9bcpg_ln1ZT4lM";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

const CONTACT_EMAIL = "meetmovethrive.community@gmail.com";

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

// Real member registration using Supabase
document.getElementById("joinForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const name = form.querySelector('[name="name"]').value.trim();
  const email = form.querySelector('[name="email"]').value.trim();
  const password = form.querySelector('[name="password"]').value;

  const message = document.getElementById("joinMessage");
  const submitButton = form.querySelector('button[type="submit"]');

  submitButton.disabled = true;
  message.textContent = "Creating your account...";

  try {
    
const { data, error } = await supabaseClient.auth.signUp({
  email: email,
  password: password,
  options: {
    emailRedirectTo: "https://yaspis-hub.github.io/meet-move-thrive/",
    data: {
      full_name: name
    }
  }
});

    if (error) throw error;

    if (data.session) {
      message.textContent = "Welcome! Your account has been created.";
    } else {
      message.textContent =
        "Registration received! Please check your email to confirm your account.";
    }

    form.reset();

  } catch (error) {
    message.textContent = error.message || "Registration failed. Please try again.";
  } finally {
    submitButton.disabled = false;
  }
});



 // Member sign-in using Supabase
document.getElementById("loginForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const email = form.querySelector('[name="email"]').value.trim();
  const password = form.querySelector('[name="password"]').value;
  const message = document.getElementById("loginMessage");
  const button = form.querySelector('button[type="submit"]');

  button.disabled = true;
  message.textContent = "Signing in...";

  try {
    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email,
      password
    });

    if (error) throw error;

    const user = data.user;

    const { data: profile, error: profileError } = await supabaseClient
      .from("profiles")
      .select("full_name, email")
      .eq("id", user.id)
      .single();

    if (profileError) throw profileError;

    document.getElementById("memberName").textContent =
      profile.full_name || "Member";

    document.getElementById("profileName").textContent =
      profile.full_name || "Not provided";

    document.getElementById("profileEmail").textContent =
      profile.email || user.email || "Not available";

    document.getElementById("memberDashboard").hidden = false;

    form.hidden = true;

    document.getElementById("logoutButton").hidden = false;

    message.textContent = "Welcome back! You are signed in.";

    form.reset();

  } catch (error) {
    message.textContent =
      error.message || "Sign-in failed. Please try again.";
  } finally {
    button.disabled = false;
  }
});




// Member sign-out
const logoutButton = document.getElementById("logoutButton");

logoutButton.addEventListener("click", async () => {
  logoutButton.disabled = true;

  try {
    const { error } = await supabaseClient.auth.signOut();

    if (error) throw error;

    // Hide the member dashboard
    document.getElementById("memberDashboard").hidden = true;

    // Show the login form again
    document.getElementById("loginForm").hidden = false;

    // Hide the sign-out button
    logoutButton.hidden = true;

    // Reset member information
    document.getElementById("memberName").textContent = "Member";
    document.getElementById("profileName").textContent = "";
    document.getElementById("profileEmail").textContent = "";

    // Show success message
    document.getElementById("loginMessage").textContent =
      "You have signed out successfully.";

    showToast("Signed out successfully.");

  } catch (error) {
    showToast("Could not sign out. Please try again.");
  } finally {
    logoutButton.disabled = false;
  }
});

// Check the current member's login status
async function updateLoginStatus() {
  const { data: { session }, error } =
    await supabaseClient.auth.getSession();

  if (error) {
    console.error("Could not check login status:", error.message);
    return;
  }

  logoutButton.hidden = !session;
}

updateLoginStatus();


// Listen for login and logout changes
supabaseClient.auth.onAuthStateChange((_event, session) => {
  logoutButton.hidden = !session;

  if (!session) {
    document.getElementById("memberDashboard").hidden = true;
    document.getElementById("loginForm").hidden = false;

    document.getElementById("memberName").textContent = "Member";
    document.getElementById("profileName").textContent = "";
    document.getElementById("profileEmail").textContent = "";
  }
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
