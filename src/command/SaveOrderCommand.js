class SaveOrderCommand {
  execute(order) {
    order.id = Date.now();
    console.log(`Pedido guardado con ID: ${order.id}`);
  }
}

module.exports = SaveOrderCommand;
