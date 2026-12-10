const SERVICES = [
  {
    name: "Video & content",
    icon: "▶",
    color: "#ffddd4",
    description: "Short-form video and thoughtful content that make people stop, watch and remember.",
    tags: ["Reels & shorts", "Editing", "Content ideas"]
  },
  {
    name: "Social media",
    icon: "◎",
    color: "#d8edf2",
    description: "A consistent social presence, built around a clear voice and a real connection with your audience.",
    tags: ["Content planning", "Publishing", "Community"]
  },
  {
    name: "Search & SEO",
    icon: "⌕",
    color: "#e5f0cc",
    description: "Make it easier for the right people to find you, with a stronger search foundation.",
    tags: ["Site health", "Keywords", "Useful content"]
  },
  {
    name: "Paid campaigns",
    icon: "↗",
    color: "#f8eab9",
    description: "Thoughtful ad campaigns that reach the right people and give every click a purpose.",
    tags: ["Campaign setup", "Creative tests", "Measurement"]
  },
  {
    name: "Brand & design",
    icon: "✳",
    color: "#f8d9d2",
    description: "A distinct visual identity and clear messaging that feel like you, everywhere you show up.",
    tags: ["Brand identity", "Design", "Copywriting"]
  },
  {
    name: "Web development",
    icon: "⌘",
    color: "#d8e6d9",
    description: "Fast, easy-to-use websites that tell your story and make the next step obvious.",
    tags: ["Websites", "Landing pages", "Mobile-first"]
  }
];

const TEAM = [
  { name: "Chaitanya", role: "Founder & strategy", shirt: "#ff755d", background: "#f8e3d8", line: "Sets the direction and keeps every piece moving together." },
  { name: "Creative", role: "Video & content", shirt: "#5c9ca3", background: "#deedf0", line: "Turns a good idea into content people want to watch." },
  { name: "Community", role: "Social media", shirt: "#8aa958", background: "#e7eed8", line: "Helps your brand show up with a clear, consistent voice." },
  { name: "Growth", role: "Search & ads", shirt: "#d5a532", background: "#f6edce", line: "Connects your work with the people already looking for it." },
  { name: "Digital", role: "Web development", shirt: "#8c78a9", background: "#e8e1ef", line: "Builds thoughtful websites that turn visits into next steps." }
];

const HERO_SERVICES = [SERVICES[5], SERVICES[3], SERVICES[2], SERVICES[1], SERVICES[0]];
const EMAIL = "hello@brickboost.agency";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const selectedServices = new Set();

function createBrick(service, className = "") {
  const brick = document.createElement("div");
  brick.className = `brick ${className}`.trim();
  brick.style.setProperty("--brick-color", service.color);

  const label = document.createElement("span");
  label.textContent = service.name;
  const icon = document.createElement("span");
  icon.className = "brick-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = service.icon;
  brick.append(label, icon);
  return brick;
}

function playHeroAnimation() {
  const stack = document.getElementById("hero-stack");
  stack.replaceChildren();
  HERO_SERVICES.forEach((service, index) => {
    const brick = createBrick(service, "brick-drop");
    brick.style.setProperty("--drop-delay", `${index * 0.13}s`);
    stack.appendChild(brick);
  });
}

function renderServices() {
  const grid = document.getElementById("services-grid");
  const picker = document.getElementById("service-picker");

  SERVICES.forEach((service, index) => {
    const card = document.createElement("article");
    card.className = "service-card reveal";

    const top = document.createElement("div");
    top.className = "service-top";
    const icon = document.createElement("span");
    icon.className = "service-icon";
    icon.style.setProperty("--icon-bg", service.color);
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = service.icon;
    const number = document.createElement("span");
    number.className = "service-index";
    number.textContent = `0${index + 1} / 06`;
    top.append(icon, number);

    const title = document.createElement("h3");
    title.textContent = service.name;
    const description = document.createElement("p");
    description.textContent = service.description;
    const tags = document.createElement("div");
    tags.className = "service-tags";
    service.tags.forEach((tag) => {
      const item = document.createElement("span");
      item.textContent = tag;
      tags.appendChild(item);
    });
    card.append(top, title, description, tags);
    grid.appendChild(card);

    const chip = document.createElement("button");
    chip.className = "service-chip";
    chip.type = "button";
    chip.textContent = service.name;
    chip.setAttribute("aria-pressed", "false");
    chip.addEventListener("click", () => toggleService(service, chip));
    picker.appendChild(chip);
  });
}

function updateEmailLinks() {
  const selected = SERVICES.filter((service) => selectedServices.has(service.name));
  const goal = document.getElementById("project-goal").value.trim();
  const budget = document.getElementById("project-budget").value;
  const timing = document.getElementById("project-timing").value;
  const details = [];

  if (selected.length) details.push(`Services I’m interested in: ${selected.map((service) => service.name).join(", ")}`);
  if (goal) details.push(`What I’d like to improve: ${goal}`);
  if (budget) details.push(`Approximate budget: ${budget}`);
  if (timing) details.push(`Ideal timing: ${timing}`);

  const subject = details.length ? "Let’s discuss a BrickBoost project" : "Let’s build";
  const body = details.length
    ? `${details.join("\n\n")}\n\nI’d like to discuss the next steps.`
    : "";
  const href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  document.getElementById("send-stack").href = href;
  document.getElementById("contact-email").href = href;
  document.getElementById("clear-stack").disabled = selected.length === 0;
}

function renderStack(animate = false) {
  const stack = document.getElementById("preview-stack");
  const chosen = SERVICES.filter((service) => selectedServices.has(service.name));
  stack.replaceChildren();

  if (!chosen.length) {
    const empty = document.createElement("div");
    empty.className = "preview-empty";
    const mark = document.createElement("span");
    mark.setAttribute("aria-hidden", "true");
    mark.textContent = "+";
    const message = document.createElement("p");
    message.textContent = "Choose a service to add your first building block.";
    empty.append(mark, message);
    stack.appendChild(empty);
  } else {
    chosen.forEach((service, index) => {
      const brick = createBrick(service, animate && index === chosen.length - 1 ? "pop" : "");
      stack.appendChild(brick);
    });
  }

  const count = chosen.length;
  document.getElementById("stack-count").textContent =
    `${count} ${count === 1 ? "service" : "services"} selected${count === SERVICES.length ? " · the full set!" : ""}`;
  updateEmailLinks();
}

function toggleService(service, chip) {
  if (selectedServices.has(service.name)) {
    selectedServices.delete(service.name);
    chip.setAttribute("aria-pressed", "false");
  } else {
    selectedServices.add(service.name);
    chip.setAttribute("aria-pressed", "true");
  }

  renderStack(true);
}

function createTeamPortrait(member) {
  const svgNamespace = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNamespace, "svg");
  svg.setAttribute("viewBox", "0 0 120 160");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", `Illustration of ${member.name}`);

  const addShape = (tag, attributes) => {
    const shape = document.createElementNS(svgNamespace, tag);
    Object.entries(attributes).forEach(([name, value]) => shape.setAttribute(name, value));
    svg.appendChild(shape);
  };

  addShape("rect", { x: "45", y: "5", width: "30", height: "14", rx: "5", fill: "#f4c84a", stroke: "#1d2626", "stroke-width": "3" });
  addShape("rect", { x: "33", y: "16", width: "54", height: "45", rx: "14", fill: "#f4c84a", stroke: "#1d2626", "stroke-width": "3" });
  addShape("circle", { cx: "49", cy: "37", r: "3.5", fill: "#1d2626" });
  addShape("circle", { cx: "71", cy: "37", r: "3.5", fill: "#1d2626" });
  addShape("path", { d: "M48 47q12 10 24 0", fill: "none", stroke: "#1d2626", "stroke-width": "3", "stroke-linecap": "round" });
  addShape("rect", { x: "30", y: "64", width: "60", height: "53", rx: "10", fill: member.shirt, stroke: "#1d2626", "stroke-width": "3" });
  addShape("rect", { x: "16", y: "68", width: "18", height: "43", rx: "9", fill: member.shirt, stroke: "#1d2626", "stroke-width": "3" });
  addShape("rect", { x: "86", y: "68", width: "18", height: "43", rx: "9", fill: member.shirt, stroke: "#1d2626", "stroke-width": "3" });
  addShape("rect", { x: "32", y: "117", width: "25", height: "38", rx: "5", fill: "#40514d", stroke: "#1d2626", "stroke-width": "3" });
  addShape("rect", { x: "63", y: "117", width: "25", height: "38", rx: "5", fill: "#40514d", stroke: "#1d2626", "stroke-width": "3" });
  return svg;
}

function celebrate(element) {
  if (reduceMotion) return;

  const colors = ["#ff755d", "#d3f36b", "#a9d9e7", "#f4c84a"];
  for (let index = 0; index < 12; index += 1) {
    const piece = document.createElement("span");
    const angle = (Math.PI * 2 * index) / 12;
    const distance = 35 + Math.random() * 45;
    piece.style.cssText = `position:absolute;z-index:3;top:50%;left:50%;width:7px;height:7px;border-radius:2px;background:${colors[index % colors.length]};pointer-events:none;`;
    element.appendChild(piece);
    const animation = piece.animate(
      [
        { transform: "translate(-50%, -50%) scale(.6)", opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(angle) * distance}px), calc(-50% + ${Math.sin(angle) * distance}px)) rotate(130deg) scale(0)`, opacity: 0 }
      ],
      { duration: 620, easing: "cubic-bezier(.15,.7,.25,1)" }
    );
    animation.onfinish = () => piece.remove();
  }
}

function renderTeam() {
  const grid = document.getElementById("team-grid");
  TEAM.forEach((member) => {
    const card = document.createElement("button");
    card.className = "team-card";
    card.type = "button";
    card.setAttribute("aria-label", `Say hello to ${member.name}, ${member.role}`);
    card.style.setProperty("--portrait-bg", member.background);
    card.style.setProperty("--role-bg", member.background);
    card.style.setProperty("--role-color", "#38564a");

    const portrait = document.createElement("span");
    portrait.className = "team-portrait";
    portrait.setAttribute("aria-hidden", "true");
    portrait.appendChild(createTeamPortrait(member));
    const name = document.createElement("span");
    name.className = "team-name";
    name.textContent = member.name;
    const role = document.createElement("span");
    role.className = "team-role";
    role.textContent = member.role;
    const description = document.createElement("span");
    description.className = "team-description";
    description.textContent = member.line;
    card.append(portrait, name, role, description);
    card.addEventListener("click", () => {
      card.classList.remove("is-cheered");
      void card.offsetWidth;
      card.classList.add("is-cheered");
      celebrate(portrait);
    });
    grid.appendChild(card);
  });
}

function setupNavigation() {
  const toggle = document.getElementById("menu-toggle");
  const links = document.getElementById("nav-links");

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
    links.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    links.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
  });

  links.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

function setupScrollEffects() {
  const progress = document.getElementById("scroll-progress");
  let queued = false;

  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${scrollable > 0 ? window.scrollY / scrollable : 0})`;
    queued = false;
  };

  window.addEventListener("scroll", () => {
    if (!queued) {
      window.requestAnimationFrame(updateProgress);
      queued = true;
    }
  }, { passive: true });
  updateProgress();

  const revealItems = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
}

document.getElementById("replay").addEventListener("click", playHeroAnimation);
renderServices();
renderStack();
renderTeam();
setupNavigation();
setupScrollEffects();
playHeroAnimation();

document.getElementById("clear-stack").addEventListener("click", () => {
  selectedServices.clear();
  document.querySelectorAll(".service-chip").forEach((chip) => chip.setAttribute("aria-pressed", "false"));
  renderStack();
});
document.getElementById("project-goal").addEventListener("input", updateEmailLinks);
document.getElementById("project-budget").addEventListener("change", updateEmailLinks);
document.getElementById("project-timing").addEventListener("change", updateEmailLinks);
