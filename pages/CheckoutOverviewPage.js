class CheckoutOverviewPage {
  constructor(page) {
    this.page = page;
    this.finishButton = '[data-test="finish"]';
    this.completeHeader = '.complete-header';
  }

  async clickFinish() {
    await this.page.click(this.finishButton);
  }

  async verifyOrderComplete() {
    return await this.page.textContent(this.completeHeader);
  }
}

module.exports = { CheckoutOverviewPage };
