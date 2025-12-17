class ProductPage {
  constructor(page) {
    this.page = page;

    this.productSearchBar = page.getByRole('textbox', { name: 'Search Product' });
    this.productSearchIcon = page.locator('#submit_search');
    this.advertisementBanner = page.getByRole('img', { name: 'Website for practice' });

    this.page_url = page.url();
  }

  async navigate() {
    await this.page.goto('https://automationexercise.com/products'); // Assuming a base URL is configured
    console.log('The page that we navigated to was is ' + this.page.url())
  }

   getCurrentUrl() {
    return this.page.url(); // Access the URL via the page property
  }

}

module.exports = ProductPage;