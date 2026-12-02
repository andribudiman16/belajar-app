
document.addEventListener("DOMContentLoaded", async () => {

    // Load sidebar
    const sidebarResponse = await fetch("components/sidebar.html");

    document.getElementById("sidebar").innerHTML =
        await sidebarResponse.text();

    // Navigation events
    document.querySelectorAll(".nav-item").forEach(item => {

        item.addEventListener("click", event => {
            event.preventDefault();

            const page = item.dataset.page;

            loadPage(page);
        });

    });

    // Default page
    loadPage("home");

});
