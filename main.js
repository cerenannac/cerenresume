// ===== Dark mode =====
const root = document.documentElement;
document.getElementById("theme-toggle")?.addEventListener("click", () => {
  root.classList.toggle("dark");
  try { localStorage.setItem("theme", root.classList.contains("dark") ? "dark" : "light"); } catch (e) {}
});

// ===== Mobile menu =====
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.getElementById("nav-links");
navToggle?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", open);
});
navLinks?.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
  })
);

// ===== Highlight current section in nav =====
const navAnchors = [...document.querySelectorAll(".nav-links a")];
const sections = navAnchors.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach(s => navObserver.observe(s));

// ===== Reveal on scroll =====
const revealEls = document.querySelectorAll(".section-head, .card, .accordion details, .roles li, .contact-box");
revealEls.forEach(el => el.classList.add("reveal"));
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObserver.observe(el));

// ===== Project filter =====
const chips = document.querySelectorAll(".filters .chip");
const projects = document.querySelectorAll(".project");
chips.forEach(chip => {
  chip.addEventListener("click", () => {
    const filter = chip.dataset.filter;
    chips.forEach(c => {
      c.classList.toggle("is-active", c === chip);
      c.setAttribute("aria-pressed", c === chip);
    });
    projects.forEach(p => {
      const cats = p.dataset.cat.split(" ");
      p.classList.toggle("hidden", filter !== "all" && !cats.includes(filter));
    });
  });
});

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Guestbook =====
const API_URL = "https://cerenannac.com/comments"; // existing Cloudflare comment endpoint
const commentForm = document.getElementById("commentForm");
const commentList = document.getElementById("commentList");
const statusEl = document.getElementById("gb-status");

// Show visitor text as plain text, never as HTML (prevents script injection)
function renderComment(c) {
  const div = document.createElement("div");
  div.className = "comment";
  const name = document.createElement("strong");
  name.textContent = c.name || "Anonymous";
  const msg = document.createElement("p");
  msg.textContent = c.message || "";
  div.append(name, msg);
  return div;
}

async function loadComments() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    commentList.replaceChildren(...data.slice().reverse().map(renderComment));
    if (!data.length) commentList.innerHTML = '<p class="muted small">No notes yet. Be the first!</p>';
  } catch (err) {
    console.error("Error loading comments:", err);
    commentList.innerHTML = '<p class="muted small">Comments could not be loaded right now.</p>';
  }
}

commentForm?.addEventListener("submit", async e => {
  e.preventDefault();
  const fd = new FormData(commentForm);
  const name = fd.get("name").trim();
  const message = fd.get("message").trim();
  if (!name || !message) return;

  const btn = commentForm.querySelector("button");
  btn.disabled = true;
  statusEl.textContent = "Posting…";
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, message })
    });
    const result = await res.json();
    if (result.status === "success") {
      commentForm.reset();
      statusEl.textContent = "Thanks for your note!";
      loadComments();
    } else {
      statusEl.textContent = "Could not post your note. Please try again.";
    }
  } catch (err) {
    console.error("Error submitting comment:", err);
    statusEl.textContent = "Something went wrong. Please try again.";
  } finally {
    btn.disabled = false;
  }
});

if (commentList) loadComments();
