import * as productsService from "../services/products.service.js";

const handleError = (res, error, fallbackMessage) => {
  console.error(error);
  const status = error.status || 500;
  const message = status >= 500 ? fallbackMessage : error.message;
  res.status(status).json({ error: message });
};

export const getProducts = async (req, res) => {
  try {
    const products = await productsService.getAll();
    res.json(products);
  } catch (error) {
    handleError(res, error, "Error al obtener los productos");
  }
};

export const getProduct = async (req, res) => {
  try {
    const product = await productsService.getById(req.params.id);
    res.json(product);
  } catch (error) {
    handleError(res, error, "Error al obtener el producto");
  }
};

export const createProduct = async (req, res) => {
  try {
    const nuevo = await productsService.createProduct(req.body);
    res.status(201).json(nuevo);
  } catch (error) {
    handleError(res, error, "Error al crear el producto");
  }
};

export const updateProduct = async (req, res) => {
  try {
    const actualizado = await productsService.updateProduct(req.params.id, req.body);
    res.json(actualizado);
  } catch (error) {
    handleError(res, error, "Error al actualizar el producto");
  }
};

export const deleteProduct = async (req, res) => {
  try {
    await productsService.deleteProduct(req.params.id);
    res.json({ mensaje: "Producto eliminado correctamente" });
  } catch (error) {
    handleError(res, error, "Error al eliminar el producto");
  }
};