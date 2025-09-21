import type { Request, Response } from 'express';
import Interaction from '../models/Interaction.js';

export const createInteraction = async (req: Request, res: Response) => {
  try {
    const interaction = new Interaction(req.body);
    await interaction.save();
    res.status(201).json(interaction);
  } catch (error: any) {
    res.status(400).json({ message: 'Error creating interaction', error: error.message });
  }
};
