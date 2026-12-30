fetch("../data/projects.json")
    .then(response => response.json())
    .then(projects => {

        const filterButtons = document.querySelectorAll(".filter-button");

        filterButtons.forEach(button => {

            button.addEventListener("click", () => {

                const selectedCategory = button.dataset.category;

                filterButtons.forEach(btn => {
                    btn.classList.remove("active");
                });

                button.classList.add("active");

                const projectCards = document.querySelectorAll(".project-card");

                projectCards.forEach(card => {

                    if (
                        selectedCategory === "all" ||
                        card.dataset.category === selectedCategory
                    ) {
                        card.style.display = "";
                    } else {
                        card.style.display = "none";
                    }
                });
            });
        });

        const container = document.querySelector("#project-container");

        projects.forEach(project => {

            const card = document.createElement("article");
            card.classList.add("project-card");

            card.dataset.category = project.category;


            card.innerHTML = `
            <img src="${project.image}" alt="${project.title}">

                <div class="project-info">

                    <div class="project-heading">
                        <span class="project-category">${project.category}</span>
                        <h3>${project.title}</h3>
                    </div>

                    <a href="${project.link}" class="project-button">
                        View project
                        <span>↗</span>
                    </a>

                </div>
            `;
            
            container.appendChild(card);
        })
    });