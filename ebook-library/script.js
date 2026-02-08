let ebooks = [];

fetch('ebooks.json')
  .then(response => response.json())
  .then(data => ebooks = data)
  .then(() => showCategory('Trading')); // default category

function showCategory(category) {
  const library = document.getElementById('library');
  library.innerHTML = '';

  const filtered = ebooks.filter(book => book.category === category);

  filtered.forEach(book => {
    const div = document.createElement('div');
    div.className = 'book';
    div.innerHTML = `
      <img src="${book.image}" alt="${book.title}">
      <h3>${book.title}</h3>
      <p>₹${book.price}</p>
      <button onclick="buyBook('${book.title}', ${book.price}, '${book.file}')">Buy</button>
    `;
    library.appendChild(div);
  });
}

function buyBook(title, price, file) {
  alert(`Demo: You selected "${title}" for ₹${price}. Download will start.`);
  window.location.href = file;
}
