import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  email: string;
  name: string;
  password: string;
  role: 'customer' | 'waiter' | 'chef' | 'admin';
}

const UserSchema: Schema = new Schema({
  email: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['customer', 'waiter', 'chef', 'admin'], required: true },
});

export default mongoose.model<IUser>('User', UserSchema);
