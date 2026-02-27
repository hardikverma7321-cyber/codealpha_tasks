let currentIndex = 0;

const images = [
    "images/img1.jpg",
    "images/img2.jpg",
    "images/img3.jpg",
    "images/img4.jpg",
    "images/img5.jpg",
    "images/img6.jpg"
];

function openImage(index) {
    currentIndex = index;
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("lightbox-img").src = images[currentIndex];
}

function closeImage() {
    document.getElementById("lightbox").style.display = "none";
}

function changeImage(direction) {
    currentIndex += direction;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    document.getElementById("lightbox-img").src = images[currentIndex];
}

function filterImages(category) {
    const imgs = document.querySelectorAll(".gallery img");

    imgs.forEach(img => {
        if (category === "all") {
            img.style.display = "block";
        } else {
            img.style.display = img.classList.contains(category)
                ? "block"
                : "none";
        }
    });
}

//
// ✅ KEYBOARD SUPPORT
//
document.addEventListener("keydown", function(event) {

    const lightbox = document.getElementById("lightbox");

    // Only work when lightbox is open
    if (lightbox.style.display === "flex") {

        if (event.key === "ArrowRight") {
            changeImage(1);
        }

        if (event.key === "ArrowLeft") {
            changeImage(-1);
        }

        if (event.key === "Escape") {
            closeImage();
        }
    }
});
