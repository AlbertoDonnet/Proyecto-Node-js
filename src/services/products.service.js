import * as productsModel from "../models/products.model.js";

const createHttpError = (message, status) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

const validarId = (id) => {
  if (typeof id !== "string" || id.trim() === "") {
    throw createHttpError("El ID del producto es obligatorio", 400);
  }
};

const validarTexto = (valor, campo) => {
  if (typeof valor !== "string" || valor.trim() === "") {
    throw createHttpError(`El campo ${campo} debe ser un texto no vacío`, 400);
  }
};

const validarPrecio = (price) => {
  if (typeof price !== "number" || Number.isNaN(price) || price < 0) {
    throw createHttpError("El precio debe ser un número válido y no negativo", 400);
  }
};

export const getAll = async () => {
  return await productsModel.findAll();
};

export const getById = async (id) => {
  validarId(id);
  const product = await productsModel.findById(id);
  if (!product) {
    throw createHttpError("Producto no encontrado", 404);
  }
  return product;
};

export const createProduct = async (data) => {
  if (!data || typeof data !== "object") {
    throw createHttpError("Datos del producto inválidos", 400);
  }

  const { name, price, category } = data;

  if (name === undefined || price === undefined || category === undefined) {
    throw createHttpError("Faltan campos obligatorios: name, price, category", 400);
  }

  validarTexto(name, "name");
  validarTexto(category, "category");
  validarPrecio(price);

  const newProduct = {
    name: name.trim(),
    price,
    category: category.trim(),
  };

  return await productsModel.create(newProduct);
};

export const updateProduct = async (id, data) => {
  validarId(id);

  if (!data || typeof data !== "object" || Object.keys(data).length === 0) {
    throw createHttpError("No se enviaron campos para actualizar", 400);
  }

  const product = await productsModel.findById(id);
  if (!product) {
    throw createHttpError("Producto no encontrado", 404);
  }

  const cleanData = {};

  if (data.name !== undefined) {
    validarTexto(data.name, "name");
    cleanData.name = data.name.trim();
  }

  if (data.category !== undefined) {
    validarTexto(data.category, "category");
    cleanData.category = data.category.trim();
  }

  if (data.price !== undefined) {
    validarPrecio(data.price);
    cleanData.price = data.price;
  }

  if (Object.keys(cleanData).length === 0) {
    throw createHttpError("No se enviaron campos válidos para actualizar", 400);
  }

  await productsModel.update(id, cleanData);
  return { ...product, ...cleanData };
};

export const deleteProduct = async (id) => {
  validarId(id);

  const product = await productsModel.findById(id);
  if (!product) {
    throw createHttpError("Producto no encontrado", 404);
  }

  await productsModel.remove(id);
  return product;
};