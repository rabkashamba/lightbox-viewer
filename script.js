const images = document.querySelectorAll(".gallery-item");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const closeButton = document.getElementById("close-btn");


function hideModal() {
    lightbox.style.display = "none";
}



images.forEach((image, index) => {
    image.addEventListener("click", function displayModal() {
    const attributes = [
        "https://cdn.freecodecamp.org/curriculum/labs/stonehenge.jpg", 
        "https://cdn.freecodecamp.org/curriculum/labs/storm.jpg",
        "https://cdn.freecodecamp.org/curriculum/labs/trees.jpg"];


    lightbox.style.display = "flex";
    lightboxImage.setAttribute("src", attributes[index]);


});
});


lightbox.addEventListener("click", hideModal);
closeButton.addEventListener("click", hideModal);