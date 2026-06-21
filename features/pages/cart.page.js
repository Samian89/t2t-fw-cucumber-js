// Page Object for product catalog + cart interactions.
class CartPage {
  constructor(page) {
    this.page = page;
    this.cartBadge = page.getByTestId('cart-count');
    this.cartLink = page.getByRole('link', { name: 'Cart' });
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  async gotoProducts() {
    await this.page.goto('/products');
  }

  async addProduct(name) {
    const card = this.page.getByRole('listitem').filter({ hasText: name });
    await card.getByRole('button', { name: 'Add to cart' }).click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async cartCount() {
    return Number(await this.cartBadge.innerText());
  }
}

module.exports = { CartPage };
