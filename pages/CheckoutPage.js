class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.firstNameInput = '[data-test="firstName"]';
    this.lastNameInput = '[data-test="lastName"]';
    this.zipInput = '[data-test="postalCode"]';
    this.continueButton = '[data-test="continue"]';
  }

  async enterInformation(firstName, lastName, zip) {
    await this.page.fill(this.firstNameInput, firstName);
    await this.page.fill(this.lastNameInput, lastName);
    await this.page.fill(this.zipInput, zip);
  }

  async clickContinue() {
    await this.page.click(this.continueButton);
  }
}

module.exports = { CheckoutPage };
