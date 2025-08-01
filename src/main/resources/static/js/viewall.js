const apiUrl = "http://localhost:8080/api/book";

async function loadBooks() {
  try {
    const res = await fetch(apiUrl);
    if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);

    const books = await res.json();
    const carousel = document.getElementById("book-carousel");
    carousel.innerHTML = ""; // Clear old cards

    books.forEach((book, index) => {
      const card = document.createElement("div");
      card.className = "book-card";

      card.innerHTML = `
        <h3>📖 ${book.title}</h3>
        <p>🆔 <strong>ID:</strong> ${book.id}</p>
        <p>✍️ <strong>Author:</strong> ${book.author}</p>
        <p>🗂️ <strong>Category:</strong> ${book.category}</p>
        <p>✅ <strong>Available:</strong> ${book.available ? "Yes" : "No"}</p>
      `;

      carousel.appendChild(card);
    });
  } catch (error) {
    console.error("Failed to load books:", error);

    const carousel = document.getElementById("book-carousel");
    carousel.innerHTML = `
      <div class="error-message">⚠️ Failed to load books. Please try again later.</div>
    `;
  }
}

document.addEventListener("DOMContentLoaded", loadBooks);
