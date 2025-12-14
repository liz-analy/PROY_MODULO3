const Product = require('../../../../domain/entities/product.entity');
const ProductRepositiry = require('../../../../domain/repositories/product.repository.interface');
const productModel = require('./models/product.model');
 
class ProductMongoRepository extends ProductRepositiry { // ¡Implementa la misma interfaz!
    async getAll() {
        const products = await productModel.find();
        return products.map(p => new Product(p._id.toString(), p.name, p.description, p.price, p.stock, p.category, p.imageUrl, p.marca));
    }

    async getById(id) {
        const product = await productModel.findById(id);
        if (!product) return null;
        return new Product(product._id.toString(), product.name, product.description, product.price, product.stock, product.category, product.imageUrl, product.marca);
    }

    async create(productEntity) {
        const newProduct = new productModel({
            name: productEntity.name,
            description: productEntity.description,
            price: productEntity.price,
            stock: productEntity.stock,
            category: productEntity.category,
            imageUrl: productEntity.imageUrl,
            marca: productEntity.marca
        });
        const savedProduct = await newProduct.save();
        return new Product(savedProduct._id.toString(), savedProduct.name, savedProduct.description, savedProduct.price, savedProduct.stock, savedProduct.category, savedProduct.imageUrl, savedProduct.marca);
    }

    async update(id, productEntity){
        const updateProduct = await productModel.findByIdAndUpdate(id, {
            name: productEntity.name,
            description: productEntity.description,
            price: productEntity.price,
            stock: productEntity.stock,
            category: productEntity.category,
            imageUrl: productEntity.imageUrl,
            marca: productEntity.marca
        }, { new: true });
        if (!updateProduct) return null;
        return new Product(updateProduct._id.toString(), updateProduct.name, updateProduct.description, updateProduct.price, updateProduct.stock, updateProduct.category, updateProduct.imageUrl, updateProduct.marca);
    }

    async delete(id){
        await productModel.findByIdAndDelete(id);
    }
}
module.exports = ProductMongoRepository;