class CuponController {
    constructor(cuponService) {
        this.cuponService = cuponService;
    }

    getAll = async (req, res) => {
        const cupons = await this.cuponService.getAllCupons();
        res.status(200).json(cupons);
    }

    getById = async (req, res) => {
        const { id } = req.params;
        const cupon = await this.cuponService.getCuponById(id);
        if (cupon) res.status(200).json(cupon);
        else res.status(404).json({ message: 'Cupon not found' });
    }

    create = async (req, res) => {
        const cupon = await this.cuponService.createCupon(req.body);
        res.status(201).json(cupon);
    }

    update = async (req, res) => {
        const { id } = req.params;
        const cupon = await this.cuponService.updateCupon(id, req.body);
        if (cupon) res.status(200).json(cupon);
        else res.status(404).json({ message: 'Cupon not found' });
    }

    delete = async (req, res) => {
        const { id } = req.params;
        await this.cuponService.deleteCupon(id);
        res.status(204).send();
    }

}

module.exports = CuponController