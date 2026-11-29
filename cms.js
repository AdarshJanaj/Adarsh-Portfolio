async function loadManagedContent() {
  try {
    const response = await fetch("data.json");
    if (!response.ok) return;
    const content = await response.json();

    const projectGrid = document.querySelector(".projects-grid");
    content.projects.forEach((project) => {
      const image = portfolioAssetPath(project.image);
      const ppt = portfolioAssetPath(project.ppt);
      const pdf = portfolioAssetPath(project.pdf);
      const card = document.createElement("article");
      card.className = "project-card reveal";
      card.innerHTML = `
        ${image ? `<img class="managed-project-image" src="${escapeAttribute(image)}" alt="${escapeAttribute(project.name)}">` : ""}
        <div class="project-open managed-project-copy">
          <span class="project-number">MANAGED PROJECT</span>
          <span class="project-icon" aria-hidden="true">⌁</span>
          <strong>${escapeHtml(project.name)}</strong>
          <span class="project-summary">${escapeHtml(project.description)}</span>
        </div>
        <div class="project-actions">
          ${pdf ? `<a class="project-download" href="${escapeAttribute(pdf)}" target="_blank" rel="noopener">View PDF <span aria-hidden="true">↗</span></a>` : ""}
          ${pdf ? `<a class="project-download" href="${escapeAttribute(pdf)}" download>Download PDF <span aria-hidden="true">↓</span></a>` : ""}
          ${ppt ? `<a class="project-download" href="${escapeAttribute(ppt)}" target="_blank" rel="noopener">View PPT <span aria-hidden="true">↗</span></a>` : ""}
          ${ppt ? `<a class="project-download" href="${escapeAttribute(ppt)}" download>Download PPT <span aria-hidden="true">↓</span></a>` : ""}
        </div>`;
      projectGrid.appendChild(card);
    });

    const certificateGrid = document.querySelector(".certificate-grid");
    content.certificates.forEach((certificate) => {
      const pdf = portfolioAssetPath(certificate.pdf);
      const card = document.createElement("article");
      card.className = "certificate-card managed-certificate-card reveal";
      card.innerHTML = `
        <span class="certificate-icon" aria-hidden="true">PDF</span>
        <span>
          <strong>${escapeHtml(certificate.name)}</strong>
          <span class="certificate-actions">
            <a href="${escapeAttribute(pdf)}" target="_blank" rel="noopener">View <span aria-hidden="true">↗</span></a>
            <a href="${escapeAttribute(pdf)}" download>Download <span aria-hidden="true">↓</span></a>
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

function portfolioAssetPath(value) {
  return String(value || "").replace(/^\/+/, "");
}

loadManagedContent();
