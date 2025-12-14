class Cupon {
    constructor(id, code, description, discount, expirationDate ){
        this.id = id;
        this.code = code;
        this.description = description;
        this.discount = discount;
        this.expirationDate = expirationDate
    }
    current() {
        return new Date() <= new Date(this.expirationDate);
    }
}
module.exports = Cupon;