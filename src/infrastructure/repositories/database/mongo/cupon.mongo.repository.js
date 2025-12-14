const Cupon = require('../../../../domain/entities/cupon.entity');
const CuponRepository = require('../../../../domain/repositories/cupon.repository.interface');
const CuponModel = require('./models/cupon.model');

class CuponMongoRepository extends CuponRepository {
    async getAll() {
        const cupons = await CuponModel.find();
        return cupons.map(c => new Cupon(c._id.toString(), c.code, c.description, c.discount, c.expirationDate));
    }

    async getById(id){
        const cupon = await CuponModel. findById(id);
        if (!cupon) return null;
        return new Cupon(cupon._id.toString(), cupon.code, cupon.description, cupon.discount, cupon.expirationDate);
    }

    async getByCode(code) {
        const cupon = await CuponModel.findOne({ codigo });
        if (!cupon) return null;
        return new Cupon(cupon._id.toString(), cupon.description, cupon.discount, cupon.expirationDate);
    }

    async create(cuponEntity) {
        const newCupon = new CuponModel({
            code: cuponEntity.code,
            description: cuponEntity.description,
            discount: cuponEntity.discount,
            expirationDate: cuponEntity.expirationDate
        });
        const saved = await newCupon.save();
        return new Cupon(saved._id.toString(), saved.code, saved.description, saved.discount, saved.expirationDate);
    }

    async update(id, cuponEntity){
        const updated = await CuponModel.findByIdAnUpdate(id, {
            code: cuponEntity.code,
            description: cuponEntity.description,
            discount: cuponEntity.discount,
            expirationDate: cuponEntity.expirationDate
        }, {new: true });
        if (!updated) return null;
        return new Cupon(uodated._id.toString(), updated.codigo, updated.description, updated.discount, updated.expirationDate);
    }

    async delete(id) {
        await CuponModel.findByIdAndDelete(id)
    }
}

module.exports = CuponMongoRepository;