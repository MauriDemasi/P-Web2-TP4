import { UsuarioAdmin } from '../models/index.js';

export const getAll = async (req, res) => {
  try {
    const items = await UsuarioAdmin.findAll({ attributes: { exclude: ['password'] } });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getById = async (req, res) => {
  try {
    const item = await UsuarioAdmin.findByPk(req.params.id, { attributes: { exclude: ['password'] } });
    if (!item) return res.status(404).json({ error: 'No encontrado' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const create = async (req, res) => {
  try {
    const item = await UsuarioAdmin.create(req.body);
    const result = item.toJSON();
    delete result.password;
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const update = async (req, res) => {
  try {
    const item = await UsuarioAdmin.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'No encontrado' });
    await item.update(req.body);
    const result = item.toJSON();
    delete result.password;
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const remove = async (req, res) => {
  try {
    const item = await UsuarioAdmin.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'No encontrado' });
    await item.destroy();
    res.json({ mensaje: 'Eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
