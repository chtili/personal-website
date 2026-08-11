document.getElementById("year").textContent = new Date().getFullYear();

async function loadProjects() {
  const grid = document.getElementById("project-grid");
  try {
    const res = await fetch("projects.json");
    const projects = await res.json();
    grid.innerHTML = projects.map(renderCard).join("");
  } catch (err) {
    grid.innerHTML = "<p>Could not load projects.</p>";
    console.error(err);
  }
}

function renderCard(project) {
  const tags = (project.tags || [])
    .map((tag) => `<span class="tag">${tag}</span>`)
    .join("");

  const links = [];
  if (project.repo) links.push(`<a href="${project.repo}" target="_blank" rel="noopener">Code</a>`);
  if (project.demo) links.push(`<a href="${project.demo}" target="_blank" rel="noopener">Demo</a>`);

  return `
    <article class="project-card">
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="tags">${tags}</div>
      <div class="links">${links.join("")}</div>
    </article>
  `;
}

loadProjects();
