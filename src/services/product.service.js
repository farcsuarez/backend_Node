import * as productModel from '../models/product.model.js';

export const getAll = () => productModel.getAllProducts();
export const getById = (id) => productModel.getProductById(id);
export const create = (product) => productModel.createProduct(product);
export const update = (id, product) => productModel.updateProduct(id, product);
export const remove = (id) => productModel.deleteProduct(id);