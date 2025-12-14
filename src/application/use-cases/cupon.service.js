const Cupon = require('../../domain/entities/cupon.entity');

class CuponService {
    constructor(cuponRepository) {
        this.cuponRepository = cuponRepository;
    }

    async getAllCupons() {
        return this.cuponRepository.getAll();
    }

    async getCuponById(id) {
        return this.cuponRepository.getById(id);
    }

    async getCuponByCode(code){
        return this.cuponRepository.getByCode(code);
    }

    async createCupon(cuponData) {
        const cuponEntity = new Cupon(
            null, 
            cuponData.code,
            cuponData.description,
            cuponData.discount,
            cuponData.expirationDate
        );
        return this.cuponRepository.create(cuponEntity);
    }

    async updateCupon(id, cuponData) {
        const cuponEntity = new Cupon(
            id,
            cuponData.codigo,
            cuponData.description,
            cuponData.discount,
            cuponData.expirationDate
        );
        return this.cuponRepository.update(id, cuponEntity);
    }

    async deleteCupon(id) {
        return this.cuponRepository.delete(id);
    }
}

module.exports = CuponService;