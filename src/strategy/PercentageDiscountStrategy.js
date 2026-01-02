class PercentageDiscountStrategy {
  constructor(percentage) {
    this.percentage = percentage;
  }

  apply(amount) {
    return amount * (1 - this.percentage / 100);
  }
}

module.exports = PercentageDiscountStrategy;
