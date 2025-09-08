import express from 'express';
import { login, register, getUsers } from '../controllers/userController';
import { requireRole } from '../middleware/roleMiddleware';
import { authenticateJWT } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/login', login);
router.post('/register', register);
router.get('/', getUsers);
// Only admin can view all users
router.get('/', authenticateJWT, requireRole(['admin']), getUsers);

export default router;
