document.addEventListener("DOMContentLoaded", () => {
    const aboutBtn = document.getElementById("about-toggle");
    const aboutContent = document.getElementById("about-content");

    aboutBtn.addEventListener("click", () => {
        aboutContent.classList.toggle("active");
    });

    const track = document.querySelector(".carousel-track");
    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");

    let isDown = false;
    let startX;
    let scrollLeft;

    track.addEventListener("mousedown", (e) => {
        isDown = true;
        track.classList.add("active");

        startX = e.pageX - track.offsetLeft;
        scrollLeft = track.scrollLeft;
    });

    track.addEventListener("mouseleave", () => {
        isDown = false;
    });

    track.addEventListener("mouseup", () => {
        isDown = false;
    });

    track.addEventListener("mousemove", (e) => {
        if (!isDown) return;

        e.preventDefault();

        const x = e.pageX - track.offsetLeft;
        const walk = (x - startX) * 1.5; // velocidade

        track.scrollLeft = scrollLeft - walk;
    });


    nextBtn.addEventListener("click", () => {
        track.scrollBy({ left: 300, behavior: "smooth" });
    });

    prevBtn.addEventListener("click", () => {
        track.scrollBy({ left: -300, behavior: "smooth" });
    });

    const filters = document.querySelectorAll(".filter");

    filters.forEach(filter => {
        filter.addEventListener("click", () => {

            const value = filter.dataset.filter;
            const section = filter.closest(".projects-section");
            const cards = section.querySelectorAll(".project-card");

            cards.forEach(card => {
                const categories = card.dataset.category;

                if (value === "all" || categories.includes(value)) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });

        });
    });
});