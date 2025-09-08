import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Minus, ShoppingCart, Coffee, Cake, Sandwich, IceCream } from 'lucide-react';
import { menuItems } from '../data/menuItems';
import { MenuItem } from '../types';
import { useOrder } from '../contexts/OrderContext';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  const { addToOrder, currentOrder } = useOrder();
  const { user } = useAuth();

  const categories = [
    { id: 'all', name: 'All Items', icon: Coffee },
    { id: 'coffee', name: 'Coffee', icon: Coffee },
    { id: 'pastry', name: 'Pastries', icon: Cake },
    { id: 'sandwich', name: 'Sandwiches', icon: Sandwich },
    { id: 'dessert', name: 'Desserts', icon: IceCream },
  ];

  const filteredItems = selectedCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const handleAddToOrder = () => {
    if (selectedItem && quantity > 0) {
      addToOrder(selectedItem, quantity, notes);
      toast.success(`Added ${quantity}x ${selectedItem.name} to order`);
      setSelectedItem(null);
      setQuantity(1);
      setNotes('');
    }
  };

  const getCurrentOrderTotal = () => {
    return currentOrder.reduce((total, item) => total + (item.menuItem.price * item.quantity), 0);
  };

  const canOrder = user?.role === 'customer' || user?.role === 'waiter';

  return (
    <div className="space-y-6">
      {/* Current Order Summary */}
      {canOrder && currentOrder.length > 0 && (
        <Card className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0 shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                <span className="font-medium">Current Order: {currentOrder.length} items</span>
              </div>
              <div className="text-xl font-bold">${getCurrentOrderTotal().toFixed(2)}</div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Category Tabs */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
        <TabsList className="grid w-full grid-cols-5 bg-white/70 backdrop-blur-sm">
          {categories.map((category) => (
            <TabsTrigger 
              key={category.id} 
              value={category.id}
              className="data-[state=active]:bg-amber-500 data-[state=active]:text-white flex items-center gap-2"
            >
              <category.icon className="w-4 h-4" />
              <span className="hidden sm:inline">{category.name}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={selectedCategory} className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <Card 
                key={item.id} 
                className="group hover:shadow-2xl transition-all duration-500 hover:scale-105 bg-white/80 backdrop-blur-sm border-0 overflow-hidden"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Badge 
                    className={`absolute top-2 right-2 ${item.available ? 'bg-green-500' : 'bg-red-500'} text-white`}
                  >
                    {item.available ? 'Available' : 'Out of Stock'}
                  </Badge>
                </div>
                
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg group-hover:text-amber-700 transition-colors">
                      {item.name}
                    </CardTitle>
                    <div className="text-xl font-bold text-amber-600">${item.price.toFixed(2)}</div>
                  </div>
                  <CardDescription className="text-gray-600">
                    {item.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="pt-0">
                  {canOrder && (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300"
                          disabled={!item.available}
                          onClick={() => setSelectedItem(item)}
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Add to Order
                        </Button>
                      </DialogTrigger>
                      
                      <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                          <DialogTitle>Add to Order</DialogTitle>
                          <DialogDescription>
                            Customize your {selectedItem?.name} order
                          </DialogDescription>
                        </DialogHeader>
                        
                        {selectedItem && (
                          <div className="space-y-4">
                            <div className="flex items-center justify-center">
                              <img 
                                src={selectedItem.image} 
                                alt={selectedItem.name}
                                className="w-32 h-32 object-cover rounded-lg"
                              />
                            </div>
                            
                            <div className="text-center">
                              <h3 className="text-lg font-semibold">{selectedItem.name}</h3>
                              <p className="text-gray-600">{selectedItem.description}</p>
                              <p className="text-xl font-bold text-amber-600">${selectedItem.price.toFixed(2)}</p>
                            </div>
                            
                            <div className="flex items-center justify-center gap-4">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                              >
                                <Minus className="w-4 h-4" />
                              </Button>
                              <Input
                                type="number"
                                value={quantity}
                                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                className="w-20 text-center"
                                min="1"
                              />
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setQuantity(quantity + 1)}
                              >
                                <Plus className="w-4 h-4" />
                              </Button>
                            </div>
                            
                            <div>
                              <label className="text-sm font-medium text-gray-700">Special Notes</label>
                              <Textarea
                                placeholder="Any special requests or modifications..."
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                className="mt-1"
                              />
                            </div>
                            
                            <div className="flex justify-between items-center pt-4 border-t">
                              <div className="text-lg font-semibold">
                                Total: ${(selectedItem.price * quantity).toFixed(2)}
                              </div>
                              <Button
                                onClick={handleAddToOrder}
                                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white"
                              >
                                Add to Order
                              </Button>
                            </div>
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>
                  )}
                  
                  {!canOrder && (
                    <div className="text-center text-gray-500 py-2">
                      {user?.role === 'chef' ? 'Kitchen View Only' : 'View Only'}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <Coffee className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-medium text-gray-500 mb-2">No items found</h3>
          <p className="text-gray-400">Try selecting a different category</p>
        </div>
      )}
    </div>
  );
};

export default Menu;