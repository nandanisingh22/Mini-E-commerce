const productsDisplay = document.getElementById('productsDisplay');

const displayProducts = (products) => {
  productsDisplay.innerHTML = '';

  products.forEach((currentProduct) => {
    const card = document.createElement('div');
    card.className = 'product-card';

    card.innerHTML = `
      <img 
        src="${currentProduct.imgUrl}" 
        alt="${currentProduct.name}"
        onerror="this.src='https://via.placeholder.com/300x400?text=Image+Unavailable'"
      >
      <h3>${currentProduct.name}</h3>

      <p class="card-rating-discount-strip">
        <span>${currentProduct.rating} ⭐</span>
        <span class="discount">${currentProduct.discountpercentage}% OFF</span>
      </p>

      <p class="cart-card-button-strip">
        <span class="price">₹${currentProduct.discountedprice}/-</span>
        <span class="original-price">₹${currentProduct.price}/-</span>
        <button class="product-button">Add To Cart</button>
      </p>
    `;

    productsDisplay.appendChild(card);
  });
};

export default displayProducts;
