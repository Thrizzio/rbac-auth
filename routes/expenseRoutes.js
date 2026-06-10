import express from 'express';
import { 
  getAllExpenses, 
  getMyExpenses, 
  createExpense, 
  updateExpense, 
  approveExpense, 
  rejectExpense, 
  deleteExpense 
} from '../controllers/expenseController.js';
import { protect } from '../middleware/authMiddleware.js';
import {requiredRole} from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/', protect,requiredRole('manager','admin'), getAllExpenses);           // ❌ should be manager+
router.get('/mine', protect, getMyExpenses);
router.post('/', protect, createExpense);
router.put('/:id', protect, updateExpense);
router.put('/:id/approve', protect,requiredRole('manager','admin'), approveExpense); // ❌ should be manager+
router.put('/:id/reject', protect,requiredRole('manager','admin'), rejectExpense);   // ❌ should be manager+
router.delete('/:id', protect,requiredRole('admin'), deleteExpense);      // ❌ should be admin-only

export default router;
