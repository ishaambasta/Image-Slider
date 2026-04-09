/*
   This is a scaffold JavaScript file for the image carousel project.
   You'll need to implement the functionality of the carousel here.
   Consider the following steps:

   1. Define an array of image URLs for your carousel

   2. Keep track of the current image index
   3. Select and store references to your HTML elements (image container, prev/next buttons)
   4. Implement a function to update the displayed image
   5. Add event listeners to the prev/next buttons to change the current image
   6. Initialize the carousel with the first image

   Remember to use appropriate variable names and comments to make your code readable.
   Feel free to add any additional features or improvements to enhance the user experience!
*/

const images = [
    "img1.webp", 
    "img2.jpg", 
    "img3.webp"
];

let currentIndex = 0;
const imgElement = document.getElementById("carouselImage");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");

imgElement.src = images[currentIndex];

nextButton.addEventListener("click", () => {
   currentIndex++;
   if(currentIndex >= images.length) {
      currentIndex = 0;
   }
   imgElement.src = images[currentIndex];
});

prevButton.addEventListener("click", () => {
   currentIndex--;
   if(currentIndex < 0) {
      currentIndex = images.length - 1;
   }
   imgElement.src = images[currentIndex];
});
