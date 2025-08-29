  // Select main image
  const mainImage = document.getElementById('main-gallery');
  // Select all thumbnails
  const thumbs = document.querySelectorAll('.thumb');

  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      mainImage.src = thumb.src;
      // Add small animation when switching
      mainImage.classList.add('scale-95');
      setTimeout(() => mainImage.classList.remove('scale-95'), 150);
    });
  });
const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const closeMenu = document.getElementById("closeMenu");

  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.remove("translate-x-full");
  });

  closeMenu.addEventListener("click", () => {
    mobileMenu.classList.add("translate-x-full");
  });