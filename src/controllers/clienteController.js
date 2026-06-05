import { Cliente, Direccion } from '../models/index.js';

export const getAll = async (req, res) => {
  try {
    const items = await Cliente.findAll();
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getById = async (req, res) => {
  try {
    const item = await Cliente.findByPk(req.params.id, { include: Direccion });
    if (!item) return res.status(404).json({ error: 'No encontrado' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const create = async (req, res) => {
  try {
    const item = await Cliente.create(req.body);
    res.status(201).json(item);
  } catch (error) {
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({ error: 'Error de validación', detalles: error.errors.map(e => e.message) });
    }
    res.status(400).json({ error: error.message });
  }
};

export const update = async (req, res) => {
  try {
    const item = await Cliente.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'No encontrado' });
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
    const item = await Cliente.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'No encontrado' });
    await item.destroy();
    res.json({ mensaje: 'Eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
