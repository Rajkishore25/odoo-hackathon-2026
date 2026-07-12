const express = require('express');
const router = express.Router();
const expenseController = require('../controllers/expense.controller');
const { authenticate, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createExpenseSchema, updateExpenseSchema } = require('../validators/expense.validator');

router.use(authenticate);

router.post(
  '/',
  authorize('ADMIN', 'FLEET_MANAGER', 'FINANCIAL_ANALYST'),
  validate(createExpenseSchema),
  expenseController.createExpense
);

router.get('/', expenseController.getAllExpenses);
router.get('/summary', expenseController.getExpenseSummary);
router.get('/vehicle/:vehicleId', expenseController.getVehicleExpenses);
router.get('/:id', expenseController.getExpenseById);

router.put(
  '/:id',
  authorize('ADMIN', 'FLEET_MANAGER', 'FINANCIAL_ANALYST'),
  validate(updateExpenseSchema),
  expenseController.updateExpense
);

router.delete(
  '/:id',
  authorize('ADMIN', 'FLEET_MANAGER', 'FINANCIAL_ANALYST'),
  expenseController.deleteExpense
);

module.exports = router;
