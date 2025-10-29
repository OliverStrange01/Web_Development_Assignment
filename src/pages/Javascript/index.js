// Home page

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Attach event listeners to all 'Buy Now' buttons
document.addEventListener('DOMContentLoaded', () => {
  // Wait for the DOM to load, then select all elements with the class 'btns'
  document.querySelectorAll('.btns').forEach(button => {
    // Add a click event listener to each button
    button.addEventListener('click', () => {
      // Create an object with book details from data attributes
      const bookData = {
        title: button.dataset.title,
        price: button.dataset.price,
        format: button.dataset.format,
        author: button.dataset.author,
        rating: button.dataset.rating,
        image: button.dataset.image
      };

      // Store the book information in localStorage
      localStorage.setItem('selectedBook', JSON.stringify(bookData));

      // Redirect the user to the payment page
      window.location.href = "payment.html";
    });
  });
});

// Search bar functionality
document.addEventListener("DOMContentLoaded", function () {
  const searchForm = document.getElementById("searchForm"); // Form element for search
  const searchInput = document.getElementById("searchInput"); // Input field for search

  // Ensure both the form and input exist
  if (searchForm && searchInput) {
    // Add a submit event listener to the form
    searchForm.addEventListener("submit", function (e) {
      e.preventDefault(); // Prevent page reload
      const query = searchInput.value.toLowerCase(); // Convert input to lowercase for a case-insensitive search
      const books = document.querySelectorAll(".book"); // Select all book elements

      books.forEach(book => {
        const title = book.querySelector("h2").textContent.toLowerCase(); // Get the book title
        const author = book.querySelector(".book-description p:nth-of-type(3)").textContent.toLowerCase(); // Get the author’s name

        // Display the book if the query matches the title or author; otherwise, hide it
        if (title.includes(query) || author.includes(query)) {
          book.style.display = "flex"; // Show matching book
        } else {
          book.style.display = "none"; // Hide non-matching book
        }
      });
    });
  }
});

// High contrast toggle functionality
const toggle = document.getElementById('contrastToggle');

// Add a click listener to the toggle button
toggle.addEventListener('click', () => {
  // Toggle the 'high-contrast' class on the body element
  document.body.classList.toggle('high-contrast');

  // Check if high contrast is active and update the button label accordingly
  const active = document.body.classList.contains('high-contrast');
  toggle.textContent = active ? "Disable High Contrast" : "Enable High Contrast";

  // Save the contrast mode state in localStorage
  localStorage.setItem('contrast', active);
});

// Persist contrast mode between sessions
window.addEventListener('DOMContentLoaded', () => {
  // If contrast mode was previously enabled, re-enable it on page load
  if (localStorage.getItem('contrast') === 'true') {
    document.body.classList.add('high-contrast');
    toggle.textContent = "Disable High Contrast";
  }
});