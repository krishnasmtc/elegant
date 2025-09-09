// Extract query from URL
function getSearchQuery() {
  const params = new URLSearchParams(window.location.search);
  return params.get("q")?.toLowerCase() || "";
}

function displayResults(results) {
  const resultsContainer = document.getElementById("search-results");
  resultsContainer.innerHTML = "";

  if (results.length === 0) {
    resultsContainer.innerHTML = "<p>No products found.</p>";
    return;
  }

  results.forEach(product => {
    const productHTML = `
      <div class="product-item">
        <a href="product.html?id=${product.id}" class="product-link">
          <div class="img-box">
            <img src="${product.images?.[0]}" alt="${product.name}">
          </div>
          <div class="info">
            <h3>${product.name}</h3>
            <p class="price">From $${product.price}</p>
            <p class="category">${product.category}</p>
          </div>
        </a>
      </div>
    `;
    resultsContainer.innerHTML += productHTML;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const query = getSearchQuery();
  document.getElementById("search-query-text").textContent = query;

  const filteredProducts = window.productData.filter(product =>
    product.name.toLowerCase().includes(query)
  );

  displayResults(filteredProducts);
});
