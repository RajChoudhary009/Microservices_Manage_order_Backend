const { getFromService } = require('./httpClient');

// Get product details from Product Service
function getProduct(id) {
  return getFromService(process.env.PRODUCT_SERVICE_URL, `/products/${id}`, 'Product');
}

module.exports = { getProduct };
