class Order {
    constructor(id, producto, descripcion, cantidad, precio, descuento ) {
        this.id = id;
        this.producto = producto;
        this.descripcion = descripcion;
        this.cantidad = cantidad;
        this.precio = precio;
        this.descuento = descuento ?? 0;
        this.total = (cantidad * precio) - ((cantidad * precio) * (descuento/100));
    }
}

module.exports = Order;