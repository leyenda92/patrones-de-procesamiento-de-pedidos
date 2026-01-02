const Subject = require('./observer/Subject');

class OrderProcessor extends Subject {
  constructor() {
    super();
    this.commands = [];
    this.discountStrategy = null;
  }

  setDiscountStrategy(strategy) {
    this.discountStrategy = strategy;
  }

  addCommand(command) {
    this.commands.push(command);
  }

  processOrder(order) {
    // Ejecutar comandos
    this.commands.forEach(command => command.execute(order));

    // Aplicar descuento
    if (this.discountStrategy) {
      order.total = this.discountStrategy.apply(order.total);
    }

    // Notificar
    this.notify({ type: 'order_processed', order });

    return order;
  }
}

module.exports = OrderProcessor;
