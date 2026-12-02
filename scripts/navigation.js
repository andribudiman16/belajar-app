
async function loadPage(page) {

    const content = document.getElementById("page-content");

    if (page === "home") {
        const response = await fetch("pages/home.html");
        content.innerHTML = await response.text();
    } else {
        content.innerHTML = `
            <div class="page">
                <h1>${page.charAt(0).toUpperCase() + page.slice(1)}</h1>
                <p>Welcome to ${page} page.</p>
            </div>
        `;
    }

    document.querySelectorAll(".nav-item").forEach(item => {
        item.classList.toggle(
            "active",
            item.dataset.page === page
        );
    });
}
