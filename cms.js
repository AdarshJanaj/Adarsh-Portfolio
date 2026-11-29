async function loadManagedContent() {
  try {
    const response = await fetch("/api/content");
    if (!response.ok) return;
    const content = await response.json();

    const projectGrid = document.querySelector(".projects-grid");
    content.projects.forEach((project) => {
      const card = document.createElement("article");
      card.className = "project-card reveal";
      card.innerHTML = `
        ${project.image ? `<img class="managed-project-image" src="${escapeAttribute(project.image)}" alt="${escapeAttribute(project.name)}">` : ""}
        <div class="project-open managed-project-copy">
          <span class="project-number">MANAGED PROJECT</span>
          <span class="project-icon" aria-hidden="true">⌁</span>
          <strong>${escapeHtml(project.name)}</strong>
          <span class="project-summary">${escapeHtml(project.description)}</span>
        </div>
        <div class="project-actions">
          ${project.pdf ? `<a class="project-download" href="${escapeAttribute(project.pdf)}" target="_blank" rel="noopener">View PDF <span aria-hidden="true">↗</span></a>` : ""}
          ${project.pdf ? `<a class="project-download" href="${escapeAttribute(project.pdf)}" download>Download PDF <span aria-hidden="true">↓</span></a>` : ""}
          ${project.ppt ? `<a class="project-download" href="${escapeAttribute(project.ppt)}" target="_blank" rel="noopener">View PPT <span aria-hidden="true">↗</span></a>` : ""}
          ${project.ppt ? `<a class="project-download" href="${escapeAttribute(project.ppt)}" download>Download PPT <span aria-hidden="true">↓</span></a>` : ""}
        </div>`;
      projectGrid.appendChild(card);
    });

    const certificateGrid = document.querySelector(".certificate-grid");
    content.certificates.forEach((certificate) => {
      const card = document.createElement("article");
      card.className = "certificate-card managed-certificate-card reveal";
      card.innerHTML = `
        <span class="certificate-icon" aria-hidden="true">PDF</span>
        <span>
          <strong>${escapeHtml(certificate.name)}</strong>
          <span class="certificate-actions">
            <a href="${escapeAttribute(certificate.pdf)}" target="_blank" rel="noopener">View <span aria-hidden="true">↗</span></a>
            <a href="${escapeAttribute(certificate.pdf)}" download>Download <span aria-hidden="true">↓</span></a>
          </span>
        </span>`;
      certificateGrid.appendChild(card);
    });
  } catch (error) {
    console.error("Could not load portfolio content.", error);
  }
}

function escapeHtml(value) {
  const element = document.createElement("span");
  element.textContent = value || "";
  return element.innerHTML;
}

function escapeAttribute(value) {
  return escapeHtml(value).replaceAll('"', "&quot;");
}

loadManagedContent();
