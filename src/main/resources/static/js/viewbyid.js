const apiUrl = "http://localhost:8080/api/book";

async function findBook() {
  const id = document.getElementById("search-id").value.trim();
  const resultDiv = document.getElementById("result");
  resultDiv.innerHTML = ""; // Clear previous result

  if (!id) {
    resultDiv.innerHTML = `<p class="error-message">⚠️ Please enter a valid Book ID.</p>`;
    return;
  }

  try {
    const res = await fetch(`${apiUrl}/${id}`);

    if (!res.ok) {
      throw new Error("Book not found");
    }

    const book = await res.json();

    resultDiv.innerHTML = `
      <div class="flip-card">
        <div class="flip-inner">
          <div class="flip-front">
            <h2>${book.title}</h2>
            <p><strong>Author:</strong> ${book.author}</p>
            <p><strong>Category:</strong> ${book.category}</p>
            <p><strong>Available:</strong> ${book.available ? "Yes" : "No"}</p>
          </div>
          <div class="flip-back">
            <img src="${book.coverImageUrl || 'https://via.placeholder.com/250x350?text=No+Cover'}" alt="Book Cover">
          </div>
        </div>
      </div>
    `;
  } catch (error) {
    resultDiv.innerHTML = `<p class="error-message">❌ No book found with ID ${id}.</p>`;
  }
}
