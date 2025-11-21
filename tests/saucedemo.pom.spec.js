// @ts-check
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { CheckoutOverviewPage } = require('../pages/CheckoutOverviewPage');

test('Saucedemo order flow using POM', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  const checkoutOverviewPage = new CheckoutOverviewPage(page);

  // 1. Open https://www.saucedemo.com/
  await loginPage.goto();

  // 2. Login
  await loginPage.login('standard_user', 'secret_sauce');

  // 3. Add one product
  await productsPage.addFirstProductToCart();

  // 4. Open the cart
  await productsPage.openCart();

  // 5. Click on checkout
  await cartPage.clickCheckout();

  // 6. Enter First Name, Last Name, Zip
  await checkoutPage.enterInformation('John', 'Mark', '212222');

  // 7. Click on continue
  await checkoutPage.clickContinue();

  // 8. Click on Finish
  await checkoutOverviewPage.clickFinish();

  // 9. Verify message
  const message = await checkoutOverviewPage.verifyOrderComplete();
  expect(message).toContain('Thank you for your order');
});
