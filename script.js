const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');

    if (href.startsWith('#')) {
      e.preventDefault();

      const targetSection = document.querySelector(href);
      if (targetSection) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');

        const navbarHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = targetSection.offsetTop - navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    }
  });
});

// Review submission
const submitReviewBtn = document.getElementById('submitReview');
const reviewsGrid = document.getElementById('reviewsGrid');

// ----- Load reviews when website opens -----
window.addEventListener("load", () => {
    const savedReviews = JSON.parse(localStorage.getItem("reviews")) || [];
    savedReviews.forEach(review => addReviewToDOM(review.name, review.text, review.rating));
});

// ----- Submit review event -----
submitReviewBtn.addEventListener('click', () => {
    const name = document.getElementById('reviewerName').value.trim();
    const text = document.getElementById('reviewText').value.trim();
    const rating = document.getElementById('reviewRating').value;

    if (name === "" || text === "") {
        alert("Please fill in your name and review.");
        return;
    }

    // Add to screen
    addReviewToDOM(name, text, rating);

    // Save to localStorage
    saveReview(name, text, rating);

    // Clear form
    document.getElementById('reviewerName').value = "";
    document.getElementById('reviewText').value = "";
    document.getElementById('reviewRating').value = "5";

    alert("Thank you! Your review has been added.");
});

// ----- Function to add review card to DOM -----
function addReviewToDOM(name, text, rating) {
    const reviewCard = document.createElement('div');
    reviewCard.classList.add('review-card');

    const starsDiv = document.createElement('div');
    starsDiv.classList.add('stars');
    starsDiv.innerHTML = "&#9733;".repeat(rating) + "&#9734;".repeat(5 - rating);

    const reviewText = document.createElement('p');
    reviewText.classList.add('review-text');
    reviewText.textContent = text;

    const reviewerName = document.createElement('h4');
    reviewerName.classList.add('reviewer-name');
    reviewerName.textContent = name;

    reviewCard.appendChild(starsDiv);
    reviewCard.appendChild(reviewText);
    reviewCard.appendChild(reviewerName);

    reviewsGrid.appendChild(reviewCard);
}

// ----- function to save reviews in localStorage -----
function saveReview(name, text, rating) {
    const existing = JSON.parse(localStorage.getItem("reviews")) || [];
    existing.push({ name, text, rating });

    localStorage.setItem("reviews", JSON.stringify(existing));
}

