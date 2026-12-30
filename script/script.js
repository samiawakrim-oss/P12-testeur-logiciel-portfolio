// Fond sombre sur le menu quand on descend
function handleNavbarScroll() {
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
        navbar.classList.toggle("navbarDark", window.scrollY >= 100);
    });
}

// Sur mobile, fermer le menu après un clic
function handleNavbarCollapse() {
    const menu = document.getElementById("navbarSupportedContent");
    document.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", () => {
            if (menu.classList.contains("show")) {
                bootstrap.Collapse.getOrCreateInstance(menu).hide();
            }
        });
    });
}

// Une seule fonction pour créer toutes les cartes pour éviter de dupliquer le code.
function createCards(file, selector, template) {
    const row = document.createElement("div");
    row.classList.add("row");
    document.querySelector(selector).appendChild(row);

    fetch(file)
        .then((response) => response.json())
        .then((data) => {
            data.forEach((item) => {
                const column = document.createElement("div");
                column.classList.add("col-lg-4", "mt-4");
                column.innerHTML = template(item);
                row.appendChild(column);
            });
        });
}

function skillCard(item) {
    return `
        <div class="card skillsText h-100">
            <div class="card-body">
                <img src="images/${item.image}" alt="Illustration : ${item.title}" width="200" height="150" loading="lazy">
                <h3 class="card-title h4 mt-3">${item.title}</h3>
                <p class="card-text mt-3">${item.text}</p>
            </div>
        </div>`;
}

function projectCard(item) {
    const links = item.links || [
        {
            label: item.linkLabel || "Voir le projet",
            url: item.link
        }
    ];

    const menuItems = links
        .map((link) => `
            <li>
                <a class="dropdown-item" href="${link.url}" target="_blank" rel="noopener noreferrer">${link.label}</a>
            </li>`)
        .join("");

    const action = links.length > 1
        ? `
            <div class="dropdown">
                <button class="btn btn-success dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Voir les livrables du projet
                </button>
                <ul class="dropdown-menu">
                    ${menuItems}
                </ul>
            </div>`
        : `
            <a href="${links[0].url}" class="btn btn-success" target="_blank" rel="noopener noreferrer">
                ${links[0].label}
            </a>`;

    return `
        <div class="card project-card h-100">
            <img class="card-img-top" src="images/${item.image}" alt="Aperçu du projet ${item.title}" width="728" height="285" loading="lazy">
            <div class="card-body d-flex flex-column">
                <h3 class="card-title h4">${item.title}</h3>
                <p class="card-text">${item.text}</p>
                <div class="mt-auto pt-2 text-center">
                    ${action}
                </div>
            </div>
        </div>`;
}

handleNavbarScroll();
handleNavbarCollapse();
createCards("data/skills.json", "#skills .container", skillCard);
createCards("data/portfolio.json", "#portfolio .container", projectCard);