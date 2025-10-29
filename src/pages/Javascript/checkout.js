// Payment page

// Hamburger menu
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});



// Retrieve the stored book data from localStorage
const book = JSON.parse(localStorage.getItem('selectedBook'));

console.log("Book stored:", localStorage.getItem('selectedBook'));

// Display the book's information on the page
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
  // If no book is selected, show a suitable message
  document.getElementById('bookDetails').innerText = 'No book selected.';
}

// Card payment section
document.getElementById("paymentForm").addEventListener("submit", function(e) {
  e.preventDefault(); // Prevent the form from submitting normally

  // Collect payment details from the form fields
  const cardNumber = document.getElementById("cardNumber").value;
  const expYear = parseInt(document.getElementById("expYear").value);
  const expMonth = parseInt(document.getElementById("expMonth").value);
  const cvv = document.getElementById("cvv").value;

  // Create a structured object with the user’s payment input
  const paymentInput = {
    master_card: cardNumber,
    exp_year: expYear,
    exp_month: expMonth,
    cvv_code: cvv
  };

  // Validate and prepare the data before sending
  const validationResponse = validateAndPreparePaymentData(paymentInput);

  // Clear any previous error messages
  const errorMessagesDiv = document.getElementById("errorMessages");
  errorMessagesDiv.innerHTML = '';

  if (Array.isArray(validationResponse)) {
    // Display all validation errors
    validationResponse.forEach(error => {
      const errorElement = document.createElement('p');
      errorElement.textContent = error;
      errorMessagesDiv.appendChild(errorElement);
    });
  } else if (validationResponse !== null) {
    console.log("Payment Data Ready:", validationResponse);

    // Send a POST request to the server with the payment data
    fetch('https://mudfoot.doc.stu.mmu.ac.uk/node/api/creditcard', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(validationResponse)
    })
    .then(response => {
      if (!response.ok) {
        // If the server response is not successful, throw an error
        throw new Error(`Server error: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      if (data.error) {
        // If the server returns an error message, display it
        errorMessagesDiv.innerHTML = `<p style="color: red">${data.error}</p>`;
      } else {
        console.log("Success:", data);
        // Redirect to the success page and include the last 4 digits of the card number
        window.location.href = `success.html?last4=${cardNumber.slice(-4)}`;
      }
    })
    .catch(error => {
      // Handle any errors during the request
      console.error("Request failed:", error);
      errorMessagesDiv.innerHTML = `<p style="color: red">${error.message}</p>`;
    });

  } else {
    // Handle general validation failure
    const errorElement = document.createElement('p');
    errorElement.textContent = "There was an issue with your payment details. Please check your input.";
    errorMessagesDiv.appendChild(errorElement);
  }
});

// High contrast mode toggle
const toggle = document.getElementById('contrastToggle');

// Add a click listener to the toggle button
toggle.addEventListener('click', () => {
  // Switch between normal and high contrast mode
  document.body.classList.toggle('high-contrast');

  // Update the button label based on current mode
  const active = document.body.classList.contains('high-contrast');
  toggle.textContent = active ? "Disable High Contrast" : "Enable High Contrast";

  // Store the contrast preference in localStorage
  localStorage.setItem('contrast', active);
});

// Persist high contrast mode between sessions
window.addEventListener('DOMContentLoaded', () => {
  // If the user previously enabled high contrast mode, reapply it
  if (localStorage.getItem('contrast') === 'true') {
    document.body.classList.add('high-contrast');
    toggle.textContent = "Disable High Contrast";
  }
});