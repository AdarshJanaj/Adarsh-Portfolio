let credentials = sessionStorage.getItem("portfolio-admin-credentials");

function getCredentials() {
  if (!credentials) {
    const username = prompt("Admin username:", "admin");
    const password = prompt("Admin password:");
    if (!username || !password) throw new Error("Admin login cancelled.");
    credentials = btoa(`${username}:${password}`);
    sessionStorage.setItem("portfolio-admin-credentials", credentials);
  }
  return { Authorization: `Basic ${credentials}` };
}

async function apiRequest(url, options = {}) {
  const headers = { ...getCredentials(), ...(options.headers || {}) };
  const response = await fetch(url, { ...options, headers });
  if (response.status === 401) {
    sessionStorage.removeItem("portfolio-admin-credentials");
    credentials = null;
  }
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || "Request failed.");
  return body;
}

async function refreshLists() {
  const content = await apiRequest("/api/content", { headers: { "Cache-Control": "no-cache" } });

  document.querySelector("#admin-projects").innerHTML = content.projects.length
    ? content.projects.map((item) => `
      <div class="admin-list-item">
        <div><strong>${escapeHtml(item.name)}</strong><p>${escapeHtml(item.description)}</p></div>
        <button type="button" data-delete-project="${item.id}">Delete</button>
      </div>`).join("")
    : '<p class="muted">No managed projects yet.</p>';

  document.querySelector("#admin-certificates").innerHTML = content.certificates.length
    ? content.certificates.map((item) => `
      <div class="admin-list-item">
        <strong>${escapeHtml(item.name)}</strong>
        <button type="button" data-delete-certificate="${item.id}">Delete</button>
      </div>`).join("")
    : '<p class="muted">No managed certificates yet.</p>';
}

document.querySelector("#project-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    await apiRequest("/api/projects", { method: "POST", body: new FormData(event.target) });
    event.target.reset();
    await refreshLists();
  } catch (error) {
    alert(error.message);
  }
});

document.querySelector("#certificate-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    await apiRequest("/api/certificates", { method: "POST", body: new FormData(event.target) });
    event.target.reset();
    await refreshLists();
  } catch (error) {
    alert(error.message);
  }
});

document.addEventListener("click", async (event) => {
  const projectButton = event.target.closest("[data-delete-project]");
  const certificateButton = event.target.closest("[data-delete-certificate]");
  if (!projectButton && !certificateButton) return;
  if (!confirm("Delete this item and its uploaded files?")) return;

  try {
    if (projectButton) await apiRequest(`/api/projects/${projectButton.dataset.deleteProject}`, { method: "DELETE" });
    if (certificateButton) await apiRequest(`/api/certificates/${certificateButton.dataset.deleteCertificate}`, { method: "DELETE" });
    await refreshLists();
  } catch (error) {
    alert(error.message);
  }
});

function escapeHtml(value) {
  const element = document.createElement("span");
  element.textContent = value || "";
  return element.innerHTML;
}

refreshLists().catch((error) => alert(error.message));
