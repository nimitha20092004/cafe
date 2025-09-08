import mongoose, { Schema, Document } from 'mongoose';

export interface IOrderItem {
  menuItem: mongoose.Types.ObjectId;
  quantity: number;
  notes?: string;
}

export interface IOrder extends Document {
  customerId: mongoose.Types.ObjectId;
  customerName: string;
  items: IOrderItem[];
  status: 'pending' | 'preparing' | 'ready' | 'served' | 'cancelled';
  total: number;
  createdAt: Date;
  updatedAt: Date;
  paymentMethod?: 'cash' | 'card' | 'digital';
  tableNumber?: string;
}

const OrderItemSchema: Schema = new Schema({
  menuItem: { type: Schema.Types.ObjectId, ref: 'MenuItem', required: true },
  quantity: { type: Number, required: true },
  notes: { type: String },
});

const OrderSchema: Schema = new Schema({
  customerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  customerName: { type: String, required: true },
  items: { type: [OrderItemSchema], required: true },
  status: { type: String, enum: ['pending', 'preparing', 'ready', 'served', 'cancelled'], required: true },
  total: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  paymentMethod: { type: String, enum: ['cash', 'card', 'digital'] },
  tableNumber: { type: String },
});

export default mongoose.model<IOrder>('Order', OrderSchema);
