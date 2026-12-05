
const projects = [
  {
    name: "AppSec API Pentesting & Defense",
    description: "Zero-Trust API Authorization, IDOR/BOLA Remediation, Cryptographic Session Defense & PII Shielding — Cadence Engine Internship.",
    technologies: "JavaScript",
    link: "https://github.com/045Sreeram/appsec-api-pentesting-defense"
  },
  {
    name: "Cognifyz Internship",
    description: "JavaScript projects completed during the Cognifyz internship.",
    technologies: "JavaScript",
    link: "https://github.com/045Sreeram/Cognifyz-Internship"
  }
];

const projectList = document.getElementById("project-list");

projects.forEach(function(project) {

    const card = document.createElement("div");

    card.className = "project-card";

    card.innerHTML = `
        <h3>${project.name}</h3>

        <p>${project.description}</p>

        <p class="tech">${project.technologies}</p>

        <a href="${project.link}" target="_blank">
            View Project →
        </a>
    `;

    projectList.appendChild(card);

});
