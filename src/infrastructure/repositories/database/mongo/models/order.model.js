const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    producto: { type: String, required: true },
    descripcion: { type: String, required: true },
    cantidad: { type: Number, required: true, min: 1 },
    precio: { type: Number, required: true, min: 0 },
    descuento: { type: Number, default: 0, min: 0 },
    total: { type: Number, required: true, min: 0 },
}, {timestamps: true });

module.exports = mongoose.model('order', orderSchema);