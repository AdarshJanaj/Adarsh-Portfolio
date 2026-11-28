const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
const detailDialog = document.querySelector("#detail-dialog");
const dialogEyebrow = document.querySelector("#dialog-eyebrow");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector("#dialog-description");
const dialogClose = document.querySelector(".dialog-close");

const projectDetails = {
  vmware: {
    category: "Virtualization",
    title: "VMware Linux Administration Lab",
    description:
      "A hands-on lab using VMware to explore Linux administration in a virtual machine. The accompanying presentation is available to download from the project card."
  },
  mining: {
    category: "Internet of Things",
    title: "Mining Tracking and Worker Safety System Using IoT",
    description:
      "An IoT project focused on worker tracking and safety in a mining environment. The concept explores how connected devices can support worker visibility and safer operations."
  },
  wheelchair: {
    category: "Assistive Technology",
    title: "Bluetooth Assisted Wheelchair",
    description:
      "An assistive mobility project concept that explores Bluetooth-based control for a wheelchair, bringing together wireless communication and embedded systems."
  },
  integrity: {
    category: "Python",
    title: "File Integrity Checker using Python",
    description:
      "A Python utility project focused on checking whether files have changed, with a presentation that includes code available to download from the project card."
  }
};

function openDetails(category, title, description) {
  dialogEyebrow.textContent = category;
  dialogTitle.textContent = title;
  dialogDescription.textContent = description;
  detailDialog.showModal();
  dialogClose.focus();
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isExpanded);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    }
  });
}

document.querySelectorAll(".skill-card").forEach((card) => {
  card.addEventListener("click", () => {
    const skillName = card.querySelector("strong").textContent;
    openDetails("Skill", skillName, card.dataset.detail);
  });
});

document.querySelectorAll(".project-open").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projectDetails[button.dataset.project];
    if (project) {
      openDetails(project.category, project.title, project.description);
    }
  });
});

dialogClose.addEventListener("click", () => detailDialog.close());

detailDialog.addEventListener("click", (event) => {
  if (event.target === detailDialog) {
    detailDialog.close();
  }
});

const currentYear = document.querySelector("#current-year");
currentYear.textContent = new Date().getFullYear();

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}
