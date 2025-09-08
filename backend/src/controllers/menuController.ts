import { Request, Response } from 'express';
import MenuItemModel, { IMenuItem } from '../models/MenuItemModel';

export const getMenu = async (_req: Request, res: Response) => {
  const menu = await MenuItemModel.find();
  res.json(menu);
};

export const addMenuItem = async (req: Request, res: Response) => {
  const item = new MenuItemModel(req.body);
  await item.save();
  res.status(201).json(item);
};
