class OrderLogger {
  update(event) {
    if (event.type === 'order_processed') {
      console.log(`Pedido procesado: ${event.order.id}`);
    }
  }
}

module.exports = OrderLogger;
