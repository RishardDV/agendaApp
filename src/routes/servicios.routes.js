import { Router } from 'express';
import {
  listarServicios,
  obtenerServicio,
  crearServicio,
  actualizarServicio,
  eliminarServicio,
} from '../controllers/servicios.controller.js';

const router = Router();

router.get('/', listarServicios);
router.get('/:id', obtenerServicio);
router.post('/', crearServicio);
router.put('/:id', actualizarServicio);
router.delete('/:id', eliminarServicio);

export default router;