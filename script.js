const content = window.FLINKT_CONTENT || {};
const addCards = (id, items, render) => {
  const el = document.getElementById(id);
  if (el) el.innerHTML = items.map(render).join("");
};
addCards("focus-grid", content.focusAreas || [], x => `<article class="focus-card"><span class="focus-no">${x.number}</span><div><div class="focus-icon">${x.icon}</div><h3>${x.title}</h3><p>${x.description}</p></div></article>`);
addCards("updates-grid", content.updates || [], x => `<article class="update-card"><span>${x.type}</span><h3>${x.title}</h3><p>${x.description}</p></article>`);
addCards("themes-list", content.themes || [], (x,i) => `<div class="theme-item"><span>0${i+1}</span><strong>${x}</strong></div>`);
addCards("projects-list", content.projects || [], x => `<article class="project-card"><span>${x.status}</span><h3>${x.title}</h3><p>${x.description}</p></article>`);
addCards("people-grid", content.people || [], x => `<article class="person-card"><div class="person-avatar" aria-hidden="true">${x.initials}</div><span>${x.role}</span><h3>${x.name}</h3><p><strong>${x.expertise}</strong></p><p>${x.bio}</p></article>`);
document.getElementById("year").textContent = new Date().getFullYear();
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false");
}));
