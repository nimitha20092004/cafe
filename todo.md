# Cafe Noir App Development Plan

## MVP Features to Implement:

### 1. Core Pages & Components
- **Landing Page**: Hero section with cafe branding, features showcase
- **Authentication**: Login/Register pages with role selection
- **Dashboard**: Role-based dashboards for Customer, Waiter, Chef, Admin

### 2. User Roles & Features
- **Customer**: Browse menu, place orders, view order status, payment
- **Waiter**: Create orders for customers, view active orders
- **Chef**: View orders, update order status (preparing, ready, served)
- **Admin**: Manage menu items, view all orders, user management

### 3. Core Components
- **Menu Component**: Display food items with images, categories, prices
- **Order Management**: Order creation, status tracking, order history
- **Payment System**: Mock payment interface with different options
- **User Management**: Role-based access control

### 4. Files to Create:
1. `src/contexts/AuthContext.tsx` - Authentication state management
2. `src/contexts/OrderContext.tsx` - Order state management
3. `src/pages/Landing.tsx` - Landing page
4. `src/pages/Login.tsx` - Login page
5. `src/pages/Register.tsx` - Register page
6. `src/pages/Dashboard.tsx` - Role-based dashboard
7. `src/components/Menu.tsx` - Menu display component
8. `src/components/OrderManagement.tsx` - Order management
9. `src/data/menuItems.ts` - Menu data with images
10. `src/types/index.ts` - TypeScript types

### 5. Design Features:
- Dark theme with coffee/noir aesthetic
- Smooth hover effects and animations
- Modern glassmorphism design elements
- Responsive layout
- Creative micro-interactions

### 6. Technical Implementation:
- React with TypeScript
- Context API for state management
- Local storage for data persistence
- Shadcn/ui components for consistent UI
- Tailwind CSS for styling