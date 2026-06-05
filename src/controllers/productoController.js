import { Producto, Categoria } from '../models/index.js';

export const getAll = async (req, res) => {
  try {
    const items = await Producto.findAll({ include: Categoria });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getById = async (req, res) => {
  try {
    const item = await Producto.findByPk(req.params.id, { include: Categoria });
    if (!item) return res.status(404).json({ error: 'No encontrado' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const create = async (req, res) => {
  try {
    if (req.body.categoriaId) {
      const categoria = await Categoria.findByPk(req.body.categoriaId);
      if (!categoria) return res.status(400).json({ error: `La categoría con ID ${req.body.categoriaId} no existe` });
    }

    const item = await Producto.create(req.body);
    res.status(201).json(item);
  } catch (error) {
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({ error: 'Faltan campos obligatorios', detalles: error.errors.map(e => e.message) });
    }
    res.status(400).json({ error: error.message });
  }
};

export const update = async (req, res) => {
  try {
    const item = await Producto.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'No encontrado' });
    
    if (req.body.categoriaId) {
      const categoria = await Categoria.findByPk(req.body.categoriaId);
      if (!categoria) return res.status(400).json({ error: `La categoría con ID ${req.body.categoriaId} no existe` });
    }

    await item.update(req.body);
    res.json(item);
  } catch (error) {
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({ error: 'Error de validación', detalles: error.errors.map(e => e.message) });
    }
    res.status(400).json({ error: error.message });
  }
};

export const remove = async (req, res) => {
  try {
    const item = await Producto.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'No encontrado' });
    await item.destroy();
    res.json({ mensaje: 'Eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
