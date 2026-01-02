class ValidateOrderCommand {
  execute(order) {
    if (!order.items || order.items.length === 0) {
      throw new Error('Pedido vacío');
    }
    console.log('Pedido validado');
  }
}

module.exports = ValidateOrderCommand;
