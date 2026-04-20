const username = "josiasmarte";

const reposPermitidos = [
  "Primer-parcial-web",
  "Clon-de-netflix",
  "Proyecto-Final-Desarrollo-Web-",
  "2do-Blog-de-noticias",
  "Formularios"
];

fetch(`https://api.github.com/users/${username}/repos`)
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("projects-container");

    data
      .filter(repo => reposPermitidos.includes(repo.name))
      .forEach(repo => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
          <h3>${repo.name.replaceAll("-", " ")}</h3>
          <p>${repo.description || "Proyecto académico de desarrollo web"}</p>
          <p class="tech">🧑‍💻 ${repo.language || "N/A"}</p>
          <a href="${repo.html_url}" target="_blank">Ver en GitHub</a>
          `;

        container.appendChild(card);
      });
  });