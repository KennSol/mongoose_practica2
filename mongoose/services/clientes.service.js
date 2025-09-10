import Cliente from '../models/cliente.model.js';

export const getClientes = async () => {
  try {
    const clientes = await Cliente.find({});
    return clientes;
  } catch (error) {
    throw new Error('Error al obtener clientes desde la base de datos');
  }
};