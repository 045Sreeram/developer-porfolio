// Turn on scroll animation only if JS works
document.documentElement.classList.add("reveal");

// ---------- Render project cards ----------
const projectList = document.getElementById("project-list");

if (typeof projects !== "undefined" && projectList) projects.forEach(function (project) {
  const card = document.createElement("div");
  card.className = "project-card";

  card.innerHTML = `
    <h3>${project.name}</h3>
    <p>${project.description}</p>
    <p class="tech">${project.technologies}</p>
    <a href="project.html?name=${encodeURIComponent(project.name)}">
      View Project →
    </a>
  `;

  projectList.appendChild(card);
});

// ---------- Scroll reveal animation ----------
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("visible");
  });
}, { threshold: 0.15 });

document.querySelectorAll("section").forEach(s => observer.observe(s));
// ---------- Water drop touch effect ----------
document.addEventListener("pointerdown", function (e) {
  const drop = document.createElement("span");
  drop.className = "water-drop";
  drop.style.left = e.clientX + "px";
  drop.style.top = e.clientY + "px";
  document.body.appendChild(drop);
  setTimeout(() => drop.remove(), 1200);
});