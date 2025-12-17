class CartPage {
  constructor(page) {
    this.page = page;

    this.proceedToCheckoutButton = page.getByText('Proceed To Checkout');
    //More elements that pertain only to this page
    this.page_url = page.url();
  }

  async navigate() {
    await this.page.goto('https://automationexercise.com/view_cart'); // Assuming a base URL is configured
    console.log('The page that we navigated to was is ' + this.page.url())
  }

   getCurrentUrl() {
    return this.page.url(); // Access the URL via the page property
  }

}

module.exports = CartPage;