import { Request, Response } from 'express';
import OrderModel, { IOrder } from '../models/OrderModel';

export const getOrders = async (_req: Request, res: Response) => {
  const orders = await OrderModel.find();
  res.json(orders);
};

export const placeOrder = async (req: Request, res: Response) => {
  const { customerId, customerName, items, paymentMethod, tableNumber, total } = req.body;
  const newOrder = new OrderModel({
    customerId,
    customerName,
    items,
    status: 'pending',
    total,
    paymentMethod,
    tableNumber,
  });
  await newOrder.save();
  res.status(201).json(newOrder);
};

export const updateOrderStatus = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;
  const order = await OrderModel.findById(id);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  order.status = status;
  order.updatedAt = new Date();
  await order.save();
  res.json(order);
};
