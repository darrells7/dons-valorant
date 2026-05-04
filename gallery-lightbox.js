document.addEventListener("DOMContentLoaded", () => {
    const galleryImages = document.querySelectorAll("#gallery img");
    const playvsLink = "https://app.playvs.com/app/standings";
    const bracketDropdownInfo = {
        fall_2024: {
            season: "Fall 2024",
            region: "Mountain Region"
        },
        spring_2025: {
            season: "Spring 2025",
            region: "Utah Region"
        },
        playvscup_2025: {
            season: "PlayVS Cup 2025",
            region: "Nationals"
        },
        fall_2025: {
            season: "Fall 2025",
            region: "Mountain Region"
        },
        spring_2026: {
            season: "Spring 2026",
            region: "Mountain Region"
        }
    };
    const noDetails = ["clash_2026", "playvscup_2026"];
    let currentIndex = 0;
    let currentFigureId = "";
    const lightbox = document.createElement("div");
    lightbox.id = "lightbox";
    lightbox.style.display = "none";
    lightbox.innerHTML = `
        <div id="lightbox-overlay"></div>
        <div id="lightbox-content">
            <button id="lightbox-close">✖</button>
            <button id="lightbox-prev">◀</button>
            <img id="lightbox-img" src="" alt="">
            <button id="lightbox-next">▶</button>

            <div id="lightbox-caption"></div>

            <button id="lightbox-view">VIEW BRACKET</button>
        </div>
    `;
    document.body.appendChild(lightbox);
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    const overlay = document.getElementById("lightbox-overlay");
    const viewBtn = document.getElementById("lightbox-view");
    function openLightbox(index) {
        currentIndex = index;
        const img = galleryImages[currentIndex];
        const figure = img.closest("figure");
        currentFigureId = figure ? figure.id : "";
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        const captionText = figure.querySelector("figcaption")?.textContent || "";
        lightboxCaption.textContent = captionText;
        lightbox.style.display = "flex";
        document.body.style.overflow = "hidden";
    }
    function closeLightbox() {
        lightbox.style.display = "none";
        document.body.style.overflow = "auto";
    }
    function showNext() {
        currentIndex = (currentIndex + 1) % galleryImages.length;
        openLightbox(currentIndex);
    }
    function showPrev() {
        currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
        openLightbox(currentIndex);
    }
    galleryImages.forEach((img, index) => {
        img.addEventListener("click", () => openLightbox(index));
    });
    closeBtn.addEventListener("click", closeLightbox);
    nextBtn.addEventListener("click", showNext);
    prevBtn.addEventListener("click", showPrev);
    overlay.addEventListener("click", closeLightbox);
    viewBtn.addEventListener("click", () => {
        if (noDetails.includes(currentFigureId)) {
            alert("Sorry we dont have more details for this yet");
            return;
        }
        if (bracketDropdownInfo[currentFigureId]) {
            const season = bracketDropdownInfo[currentFigureId].season;
            const region = bracketDropdownInfo[currentFigureId].region;
            alert(
                `This will open PlayVS standings.\n\n` +
                `On the PlayVS page:\n` +
                `1. Select the REGION dropdown: ${region}\n` +
                `2. Select the SEASON/YEAR dropdown: ${season}\n\n` +
                `Then you will see the correct standings.`
            );
            window.open(playvsLink, "_blank");
        } else {
            alert("Sorry we dont have more details for this yet");
        }
    });
    document.addEventListener("keydown", (e) => {
        if (lightbox.style.display === "flex") {
            if (e.key === "Escape") closeLightbox();
            if (e.key === "ArrowRight") showNext();
            if (e.key === "ArrowLeft") showPrev();
        }
    });
});