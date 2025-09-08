import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import type { ButtonProps } from '@/components/ui/button';
const TypedButton = Button as React.FunctionComponent<ButtonProps>;
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { Clock, CheckCircle, XCircle, CreditCard, DollarSign, Smartphone, Trash2 } from 'lucide-react';
import { useOrder } from '../contexts/OrderContext';
import { useAuth } from '../contexts/AuthContext';
import { Order } from '../types';
import { toast } from 'sonner';

const OrderManagement = () => {
  const [tableNumber, setTableNumber] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [showCheckout, setShowCheckout] = useState(false);
  const { 
    orders, 
    currentOrder, 
    removeFromOrder, 
    clearOrder, 
    placeOrder, 
    updateOrderStatus, 
    getOrdersByRole 
  } = useOrder();
  const { user } = useAuth();

  if (!user) return null;

  const userOrders = getOrdersByRole(user.role, user.id);
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'preparing': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'ready': return 'bg-green-100 text-green-800 border-green-200';
      case 'served': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'preparing': return <Clock className="w-4 h-4" />;
      case 'ready': return <CheckCircle className="w-4 h-4" />;
      case 'served': return <CheckCircle className="w-4 h-4" />;
      case 'cancelled': return <XCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const handlePlaceOrder = async () => {
    if (!paymentMethod) {
      toast.error('Please select a payment method');
      return;
    }

    try {
      const orderId = await placeOrder(paymentMethod, tableNumber || undefined);
      toast.success(`Order #${orderId.slice(-6)} placed successfully!`);
      setShowCheckout(false);
      setPaymentMethod('');
      setTableNumber('');
    } catch (error) {
      toast.error('Failed to place order');
    }
  };

  const handleUpdateStatus = (orderId: string, newStatus: string) => {
    updateOrderStatus(orderId, newStatus as Order['status']);
    toast.success(`Order status updated to ${newStatus}`);
  };

  const getCurrentOrderTotal = () => {
    return currentOrder.reduce((total, item) => total + (item.menuItem.price * item.quantity), 0);
  };

  const canPlaceOrder = user.role === 'customer' || user.role === 'waiter';
  const canUpdateStatus = user.role === 'chef' || user.role === 'waiter' || user.role === 'admin';

  return (
    <div className="space-y-6">
      {/* Current Order (for customers and waiters) */}
      {canPlaceOrder && currentOrder.length > 0 && (
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Current Order</span>
              <TypedButton
                variant="outline"
                size="sm"
                onClick={clearOrder}
                className="text-red-600 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear All
              </TypedButton>
            </CardTitle>
            <CardDescription>Review your order before checkout</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {currentOrder.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <img
                    src={item.menuItem.image}
                    alt={item.menuItem.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div>
                    <h4 className="font-medium">{item.menuItem.name}</h4>
                    <p className="text-sm text-gray-600">
                      ${item.menuItem.price.toFixed(2)} × {item.quantity}
                    </p>
                    {item.notes && (
                      <p className="text-sm text-gray-500 italic">Note: {item.notes}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="font-medium">
                    ${(item.menuItem.price * item.quantity).toFixed(2)}
                  </span>
                  <TypedButton
                    variant="outline"
                    size="sm"
                    onClick={() => removeFromOrder(item.menuItem.id)}
                    className="text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </TypedButton>
                </div>
              </div>
            ))}
            
            <Separator />
            
            <div className="flex items-center justify-between text-lg font-semibold">
              <span>Total:</span>
              <span className="text-amber-600">${getCurrentOrderTotal().toFixed(2)}</span>
            </div>
            
            <Dialog open={showCheckout} onOpenChange={setShowCheckout}>
              <DialogTrigger asChild>
                <TypedButton className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-lg py-6">
                  Proceed to Checkout
                </TypedButton>
              </DialogTrigger>
              
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Checkout</DialogTitle>
                  <DialogDescription>
                    Complete your order of ${getCurrentOrderTotal().toFixed(2)}
                  </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Table Number (Optional)</label>
                    <Input
                      placeholder="Enter table number"
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700">Payment Method</label>
                    <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select payment method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cash">
                          <div className="flex items-center gap-2">
                            <DollarSign className="w-4 h-4" />
                            Cash
                          </div>
                        </SelectItem>
                        <SelectItem value="card">
                          <div className="flex items-center gap-2">
                            <CreditCard className="w-4 h-4" />
                            Credit/Debit Card
                          </div>
                        </SelectItem>
                        <SelectItem value="digital">
                          <div className="flex items-center gap-2">
                            <Smartphone className="w-4 h-4" />
                            Digital Wallet
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <TypedButton
                    onClick={handlePlaceOrder}
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white"
                  >
                    Place Order - ${getCurrentOrderTotal().toFixed(2)}
                  </TypedButton>
                </div>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>
      )}

      {/* Orders List */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
        <CardHeader>
          <CardTitle>
            {user.role === 'customer' ? 'My Orders' : 
             user.role === 'waiter' ? 'Active Orders' :
             user.role === 'chef' ? 'Kitchen Orders' : 'All Orders'}
          </CardTitle>
          <CardDescription>
            {userOrders.length} {userOrders.length === 1 ? 'order' : 'orders'} found
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {userOrders.map((order) => (
              <Card key={order.id} className="border border-gray-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-semibold">Order #{order.id.slice(-6)}</h4>
                      <p className="text-sm text-gray-600">
                        {order.customerName} • {new Date(order.createdAt).toLocaleString()}
                      </p>
                      {order.tableNumber && (
                        <p className="text-sm text-gray-600">Table: {order.tableNumber}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <Badge className={`${getStatusColor(order.status)} flex items-center gap-1`}>
                        {getStatusIcon(order.status)}
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </Badge>
                      <p className="text-lg font-bold text-amber-600 mt-2">
                        ${order.total.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span>{item.quantity}× {item.menuItem.name}</span>
                        <span>${(item.menuItem.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  
                  {canUpdateStatus && order.status !== 'served' && order.status !== 'cancelled' && (
                    <div className="flex gap-2">
                      {user.role === 'chef' && order.status === 'pending' && (
                        <TypedButton
                          size="sm"
                          onClick={() => handleUpdateStatus(order.id, 'preparing')}
                          className="bg-blue-500 hover:bg-blue-600 text-white"
                        >
                          Start Preparing
                        </TypedButton>
                      )}
                      {user.role === 'chef' && order.status === 'preparing' && (
                        <TypedButton
                          size="sm"
                          onClick={() => handleUpdateStatus(order.id, 'ready')}
                          className="bg-green-500 hover:bg-green-600 text-white"
                        >
                          Mark Ready
                        </TypedButton>
                      )}
                      {(user.role === 'waiter' || user.role === 'admin') && order.status === 'ready' && (
                        <TypedButton
                          size="sm"
                          onClick={() => handleUpdateStatus(order.id, 'served')}
                          className="bg-gray-500 hover:bg-gray-600 text-white"
                        >
                          Mark Served
                        </TypedButton>
                      )}
                      {(user.role === 'admin') && (
                        <TypedButton
                          size="sm"
                          variant="outline"
                          onClick={() => handleUpdateStatus(order.id, 'cancelled')}
                          className="text-red-600 hover:bg-red-50"
                        >
                          Cancel
                        </TypedButton>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
            
            {userOrders.length === 0 && (
              <div className="text-center py-12">
                <Clock className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                <h3 className="text-lg font-medium text-gray-500 mb-2">No orders found</h3>
                <p className="text-gray-400">
                  {user.role === 'customer' ? 'Start by browsing our menu!' : 'Orders will appear here when available.'}
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default OrderManagement;