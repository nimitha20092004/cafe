import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useOrder } from '../contexts/OrderContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Coffee, LogOut, ShoppingCart, Clock, CheckCircle, Users, BarChart3 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Menu from '../components/Menu';
import OrderManagement from '../components/OrderManagement';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const { orders, getOrdersByRole } = useOrder();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const userOrders = getOrdersByRole(user.role, user.id);
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'preparing': return 'bg-blue-100 text-blue-800';
      case 'ready': return 'bg-green-100 text-green-800';
      case 'served': return 'bg-gray-100 text-gray-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'customer': return 'from-blue-500 to-blue-600';
      case 'waiter': return 'from-green-500 to-green-600';
      case 'chef': return 'from-orange-500 to-orange-600';
      case 'admin': return 'from-purple-500 to-purple-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'customer': return <ShoppingCart className="w-5 h-5" />;
      case 'waiter': return <Users className="w-5 h-5" />;
      case 'chef': return <Coffee className="w-5 h-5" />;
      case 'admin': return <BarChart3 className="w-5 h-5" />;
      default: return <Users className="w-5 h-5" />;
    }
  };

  const getWelcomeMessage = (role: string) => {
    switch (role) {
      case 'customer': return 'Ready to order something delicious?';
      case 'waiter': return 'Ready to serve our customers?';
      case 'chef': return 'Ready to create culinary magic?';
      case 'admin': return 'Ready to manage Café Noir?';
      default: return 'Welcome to Café Noir!';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-amber-200/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Coffee className="w-8 h-8 text-amber-600" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Café Noir</h1>
                <p className="text-sm text-gray-600 capitalize">{user.role} Dashboard</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className={`flex items-center space-x-2 px-3 py-1 rounded-full bg-gradient-to-r ${getRoleColor(user.role)} text-white`}>
                {getRoleIcon(user.role)}
                <span className="font-medium capitalize">{user.role}</span>
              </div>
              <Button 
                variant="outline" 
                onClick={handleLogout}
                className="hover:bg-red-50 hover:border-red-200 hover:text-red-600 transition-all duration-300"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <Card className="bg-gradient-to-r from-white to-amber-50 border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Welcome back, {user.name}!
                  </h2>
                  <p className="text-gray-600">{getWelcomeMessage(user.role)}</p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500">Active Orders</div>
                  <div className="text-3xl font-bold text-amber-600">{userOrders.length}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Dashboard Content */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white/70 backdrop-blur-sm">
            <TabsTrigger value="overview" className="data-[state=active]:bg-amber-500 data-[state=active]:text-white">
              Overview
            </TabsTrigger>
            <TabsTrigger value="menu" className="data-[state=active]:bg-amber-500 data-[state=active]:text-white">
              Menu
            </TabsTrigger>
            <TabsTrigger value="orders" className="data-[state=active]:bg-amber-500 data-[state=active]:text-white">
              Orders
            </TabsTrigger>
            <TabsTrigger value="management" className="data-[state=active]:bg-amber-500 data-[state=active]:text-white">
              Management
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Recent Orders */}
              <Card className="col-span-full lg:col-span-2 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-amber-600" />
                    Recent Orders
                  </CardTitle>
                  <CardDescription>Your latest order activity</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {userOrders.slice(0, 5).map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <div>
                          <div className="font-medium">Order #{order.id.slice(-6)}</div>
                          <div className="text-sm text-gray-600">
                            {order.items.length} items • ${order.total.toFixed(2)}
                          </div>
                        </div>
                        <Badge className={getStatusColor(order.status)}>
                          {order.status}
                        </Badge>
                      </div>
                    ))}
                    {userOrders.length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        No orders yet. Start by browsing our menu!
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <div className="space-y-6">
                <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-2xl font-bold text-gray-900">
                          {userOrders.filter(o => o.status === 'pending').length}
                        </div>
                        <div className="text-sm text-gray-600">Pending Orders</div>
                      </div>
                      <Clock className="w-8 h-8 text-yellow-500" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-2xl font-bold text-gray-900">
                          {userOrders.filter(o => o.status === 'served').length}
                        </div>
                        <div className="text-sm text-gray-600">Completed Orders</div>
                      </div>
                      <CheckCircle className="w-8 h-8 text-green-500" />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="menu">
            <Menu />
          </TabsContent>

          <TabsContent value="orders">
            <OrderManagement />
          </TabsContent>

          <TabsContent value="management">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Management Panel</CardTitle>
                <CardDescription>
                  {user.role === 'admin' ? 'Full system management access' : `${user.role} specific management tools`}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-gray-500">
                  <BarChart3 className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <h3 className="text-lg font-medium mb-2">Management Features</h3>
                  <p>Advanced management features coming soon...</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;