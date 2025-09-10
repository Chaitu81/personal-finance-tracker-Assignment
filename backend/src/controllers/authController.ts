import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User';
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';
export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({message:'Missing fields'});
    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({message:'Email already registered'});
    const user = await User.create({ name, email, password });
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ user: { id: user._id, name: user.name, email: user.email }, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({message:'Server error'});
  }
};
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({message:'Missing fields'});
    const user: any = await User.findOne({ email });
    if (!user) return res.status(401).json({message:'Invalid credentials'});
    const match = await user.comparePassword(password);
    if (!match) return res.status(401).json({message:'Invalid credentials'});
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ user: { id: user._id, name: user.name, email: user.email }, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({message:'Server error'});
  }
};
