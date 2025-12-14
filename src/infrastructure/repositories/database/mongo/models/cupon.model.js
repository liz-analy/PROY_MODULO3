const mongoose = require('mongoose');

const cuponSchema = mongoose.Schema(
    {
        code : { type: String, required: true, unique: true, trim: true },
        description: { type: String, required: true },
        discount : { type: Number, required: true, min: 0 },
        expirationDate: { type: Date, required: true }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Cupon', cuponSchema)