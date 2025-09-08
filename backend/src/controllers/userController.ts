import { Request, Response } from 'express';
import UserModel, { IUser } from '../models/UserModel';

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user = await UserModel.findOne({ email, password });
  if (user) {
    const { password, ...userData } = user.toObject();
    res.json(userData);
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
};

export const register = async (req: Request, res: Response) => {
  const { email, password, name, role } = req.body;
  if (await UserModel.findOne({ email })) {
    return res.status(400).json({ message: 'User already exists' });
  }
  const newUser = new UserModel({ email, name, password, role });
  await newUser.save();
  const { password: _, ...userData } = newUser.toObject();
  res.status(201).json(userData);
};

export const getUsers = async (_req: Request, res: Response) => {
  const users = await UserModel.find();
  res.json(users.map(({ password, ...rest }) => rest));
};
