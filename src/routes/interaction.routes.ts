import { Router } from 'express';
import { createInteraction } from '../controllers/interaction.controller.js';

const router: Router = Router();

router.post('/', createInteraction);

export default router;
