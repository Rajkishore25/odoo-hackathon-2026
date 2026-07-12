const expenseService = require('../services/expense.service');
const ApiResponse = require('../utils/response');

class ExpenseController {
  async createExpense(req, res, next) {
    try {
      const expense = await expenseService.createExpense(req.body, req.user.id);
      return ApiResponse.success(res, expense, 'Expense created successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  async getAllExpenses(req, res, next) {
    try {
      const result = await expenseService.getAllExpenses(req.query);
      return ApiResponse.paginated(res, result.expenses, result.pagination, 'Expenses retrieved');
    } catch (error) {
      next(error);
    }
  }

  async getExpenseById(req, res, next) {
    try {
      const expense = await expenseService.getExpenseById(req.params.id);
      return ApiResponse.success(res, expense, 'Expense retrieved');
    } catch (error) {
      next(error);
    }
  }

  async updateExpense(req, res, next) {
    try {
      const expense = await expenseService.updateExpense(req.params.id, req.body, req.user.id);
      return ApiResponse.success(res, expense, 'Expense updated successfully');
    } catch (error) {
      next(error);
    }
  }

  async deleteExpense(req, res, next) {
    try {
      await expenseService.deleteExpense(req.params.id, req.user.id);
      return ApiResponse.success(res, null, 'Expense deleted successfully');
    } catch (error) {
      next(error);
    }
  }

  async getExpenseSummary(req, res, next) {
    try {
      const { startDate, endDate } = req.query;
      const summary = await expenseService.getExpenseSummary(startDate, endDate);
      return ApiResponse.success(res, summary, 'Expense summary retrieved');
    } catch (error) {
      next(error);
    }
  }

  async getVehicleExpenses(req, res, next) {
    try {
      const { vehicleId } = req.params;
      const { startDate, endDate } = req.query;
      const expenses = await expenseService.getVehicleExpenses(vehicleId, startDate, endDate);
      return ApiResponse.success(res, expenses, 'Vehicle expenses retrieved');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ExpenseController();
