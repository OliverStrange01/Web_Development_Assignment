//Payment Success page

const urlParams = new URLSearchParams(window.location.search);
const last4 = urlParams.get('last4');

// Get the current date
const currentDate = new Date();
const formattedDate = currentDate.toLocaleDateString('en-GB'); // UK date format

// Display the order date
document.getElementById("orderDateDisplay").textContent = `Order Date: ${formattedDate}`;

// Display the last 4 digits of the card number
if (last4) {
  document.getElementById("cardNumberDisplay").textContent = "************" + last4;
} else {
  document.getElementById("cardNumberDisplay").textContent = "Card number not found.";
}

// Retrieve the stored book data from localStorage
const book = JSON.parse(localStorage.getItem('selectedBook'));

// Display the book's info on the page
if (book) {
  const detailsDiv = document.getElementById('bookDetails');
  detailsDiv.innerHTML = `
    <h2>${book.title}</h2>
    <p>Author: ${book.author}</p>
    <p>Format: ${book.format}</p>
    <p>Price: £${book.price}</p>
    <p>Rating: ${'⭐'.repeat(book.rating)}${'☆'.repeat(5 - book.rating)}</p>
    <img src="${book.image}" alt="${book.title}" class="book-image">
  `;
} else {
  document.getElementById('bookDetails').innerText = 'No book selected.';
}
