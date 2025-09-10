import { responseSuccess, responseError } from '../helpers/response.helper.js';
import { getClientes } from '../services/clientes.service.js';
import Joi from 'joi';

const querySchema = Joi.object({}); // Esquema vacío para GET simple; extender para params futuros.

export const getClientesHandler = async (req, res) => {
  try {
    const { error } = querySchema.validate(req.query);
    if (error) {
      return res.status(400).json(responseError(error.details[0].message));
    }

    const clientes = await getClientes();

    if (clientes.length > 0) {
      return res.status(200).json(responseSuccess(res.__('success_get_clientes'), clientes));
    } else {
      return res.status(404).json(responseError(res.__('no_clientes')));
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json(responseError(res.__('error_server')));
  }
};