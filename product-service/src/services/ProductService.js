const Product = require('../models/Product');
const { getCache, setCache, deleteCache } = require('../config/redis');

class ProductService {
  // ---------- PRIVATE fields: visible only inside this class ----------
  #cacheKey = 'products:all';
  #cacheTtl = 60; // seconds

  // ---------- STATIC: ProductService.createError() works without creating an object ----------
  static createError(message, status) {
    const error = new Error(message);
    error.status = status;
    return error;
  }

  // ---------- PUBLIC ----------
  // Add a new product and clear the old cache
  async createProduct(data) {
    this.#validate(data);
    const product = await Product.create({
      name: data.name,
      price: data.price,
      title: data.title,
    });
    await this.#clearCache(); // otherwise the new product would not show in the list for 60 sec
    return product;
  }

  // All products (Redis cache is used here)
  async getAllProducts() {
    const cached = await getCache(this.#cacheKey);
    if (cached) {
      console.log('CACHE HIT  -> Redis se aaya');
      return JSON.parse(cached);
    }

    console.log('CACHE MISS -> MySQL se aaya, ab Redis mein rakh raha hu');
    const products = await Product.findAll();
    await setCache(this.#cacheKey, JSON.stringify(products), this.#cacheTtl);
    return products;
  }

  // One product (directly from MySQL)
  async getProductById(id) {
    const product = await Product.findByPk(id);
    if (!product) throw ProductService.createError('Product nahi mila', 404);
    return product;
  }

  // ---------- PRIVATE methods ----------
  #validate(data) {
    if (!data.name || data.price === undefined || !data.title) {
      throw ProductService.createError('name, price aur title zaroori hain', 400);
    }
  }

  async #clearCache() {
    await deleteCache(this.#cacheKey);
    console.log('Cache saaf kiya (naya product aaya)');
  }
}

module.exports = ProductService;
