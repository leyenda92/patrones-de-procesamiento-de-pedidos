class CalculateTotalCommand {
  execute(order) {
    order.total = order.items.reduce(
      (sum, item) => sum + item.price,
      0
    );
    console.log(`Total calculado: ${order.total}`);
  }
}

module.exports = CalculateTotalCommand;
