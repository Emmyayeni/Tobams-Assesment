import type { Request, Response } from 'express';
import User from '../models/User.js';

export const createUser = async (req: Request, res: Response) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
  } catch (error: any) {
    if (error.code === 11000) {
      res.status(400).json({ message: 'Username already exists' });
    } else {
      res.status(400).json({ message: 'Error creating user', error: error.message });
    }
  }
};
