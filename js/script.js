const images = [
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=85",
  "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1200&q=85",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=85",
  "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1200&q=85",
  "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=1200&q=85",
];

let currentIndex = 0;

const img = document.getElementById("galleryImage");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const counter = document.getElementById("counter");

function update() {
  img.src = images[currentIndex];
  counter.textContent = `${currentIndex + 1} / ${images.length}`;
  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === images.length - 1;
}

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    update();
  }
});

nextBtn.addEventListener("click", () => {
  if (currentIndex < images.length - 1) {
    currentIndex++;
    update();
  }
});

update();
