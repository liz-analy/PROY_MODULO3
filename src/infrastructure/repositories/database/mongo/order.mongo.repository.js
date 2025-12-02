const Order = require("../../../../domain/entities/order.entity");
const orderRepository = require("../../../../domain/repositories/order.repository.interface");
const orderModel = require("./models/order.model");

class OrderMongoRepository extends orderRepository {
    async getAll() {
        const orders = await orderModel.find();
        return orders.map(o => new Order(o._id.toString(), o.producto, o.descripcion, o.cantidad, o.precio, o.descuento));
    }

    async getById(id){
        const order = await orderModel.findById(id);
        if (!order) return null;
        return new Order( order._id.toString(), order.producto,  order.descripcion,  order.cantidad,  order.precio,  order.descuento);
    }
    async create(orderEntity) {
        const newOrder = new orderModel({
            producto: orderEntity.producto,
            descripcion: orderEntity.descripcion,
            cantidad: orderEntity.cantidad,
            precio: orderEntity.precio,
            descuento: orderEntity.descuento,
            total: orderEntity.total
        });
        const savedOrder = await newOrder.save();
        return new Order( savedOrder._id.toString(), savedOrder.producto, savedOrder.descripcion, savedOrder.cantidad, savedOrder.precio, savedOrder.descuento);
    }
     async update(id, orderEntity) {
        const updatedOrder = await orderModel.findByIdAndUpdate(id, {
            producto: orderEntity.producto,
            descripcion: orderEntity.descripcion,
            cantidad: orderEntity.cantidad,
            precio: orderEntity.precio,
            descuento: orderEntity.descuento,
            total: orderEntity.total
        }, { new: true });

        if (!updatedOrder) return null;
        return new Order(updatedOrder._id.toString(), updatedOrder.producto, updatedOrder.descripcion, updatedOrder.cantidad, updatedOrder.precio, updatedOrder.descuento);
    }
    async delete(id) {
        await OrderModel.findByIdAndDelete(id);
    }
}
module.exports = OrderMongoRepository;