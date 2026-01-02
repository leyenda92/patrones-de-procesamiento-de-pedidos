const OrderProcessor = require('./OrderProcessor');
const OrderLogger = require('./observer/OrderLogger');

const PercentageDiscountStrategy = require('./strategy/PercentageDiscountStrategy');
const ValidateOrderCommand = require('./command/ValidateOrderCommand');
const CalculateTotalCommand = require('./command/CalculateTotalCommand');
const SaveOrderCommand = require('./command/SaveOrderCommand');

// Configuracion
const processor = new OrderProcessor();

processor.setDiscountStrategy(new PercentageDiscountStrategy(10));
processor.addCommand(new ValidateOrderCommand());
processor.addCommand(new CalculateTotalCommand());
processor.addCommand(new SaveOrderCommand());
processor.subscribe(new OrderLogger());

// Pedido
const order = {
  items: [
    { name: 'Producto 1', price: 100 },
    { name: 'Producto 2', price: 50 }
  ]
};

// Procesar
const processedOrder = processor.processOrder(order);
console.log(`Total final: ${processedOrder.total}`);
