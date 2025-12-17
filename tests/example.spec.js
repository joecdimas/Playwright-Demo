// @ts-check
import { test, expect } from '@playwright/test';
const ProductPage = require('../pages/ProductPage');
const CartPage = require('../pages/CartPage');

test('create account via API', async ({ request }) => {
  const response = await request.post('https://api.example.com/register', {
    data: {
      username: 'testuser',
      email: 'testuser@example.com',
      password: 'SecurePassword123'
    }

    expect(response.)
  });

  // Verify the account was created successfully
  expect(response.ok()).toBeTruthy();
  const body = await response.json();
  expect(body.user.username).toBe('testuser');
});

test.describe('Testing Product Page', () => {

    test.beforeEach(async ({ page }) => {
    // Visit the page and add todos before each test
    // Maybe we should log - out  or verify that we are still on the product page
  });
  
  test('Users can go to Automation Exercise Website: Product Page', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  const productPage = new ProductPage(page);

  // Go to the Product Page
  await productPage.navigate();

  // Expects the page url to be the same.
  try {
    let p_url = productPage.getCurrentUrl();
    await expect(p_url).toEqual("https://automationexercise.com/products");

  } catch(error){
    console.log('Failed to navigate to the product page');
  }
  });

test('Users can search for Tshirt and expect results', async ({ page }) => {
  const productPage = new ProductPage(page);
  await productPage.navigate();
  

  // Search for the t-shirt
  try {
    await productPage.productSearchBar.click();
    await productPage.productSearchBar.fill('tshit');
    await productPage.productSearchIcon.click();
    // expect results
    await expect(page.getByText('Searched Products  Added!')).toBeVisible();
  } catch(error){
    console.log('Failed to Search for Tshirt');
  }
  });
});

test.describe('Testing View Cart', () => {

    test.beforeEach(async ({ page }) => {
    // Visit the page and add todos before each test
    //add items to the cart
    // Maybe we should log - out  or verify that we are still on the product page
  });
  
  test('Users can see items on the cart', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  const cartPage = new CartPage(page);

  // Go to the Cart Page
  await cartPage.navigate();

  // Expects page to have a heading with the name of Installation.
  try {
    let p_url = cartPage.getCurrentUrl();
    await expect(p_url).toEqual("https://automationexercise.com/view_cart");

  } catch(error){
    console.log('Failed to navigate to the product page');
  }
  });

test('Users can purchase items', async ({ page }) => {
  //await page.goto('https://automationexercise.com/');
  const cartPage = new CartPage(page);
  await cartPage.navigate();

  // Search for the t-shirt
  try {
    cartPage.productSearchBar.fill('tshit');
    cartPage.productSearchBar.press('Enter');
    //
    
  } catch(error){
    console.log('Failed to add items to cart for Tshirt');
  }
  });
});