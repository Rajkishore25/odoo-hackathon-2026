const { prisma } = require('../config/database');
const { getPagination, getPaginationMeta } = require('../utils/pagination');

class ExpenseService {
  async createExpense(data, userId) {
    const expense = await prisma.expense.create({
      data: {
        ...data,
        date: data.date ? new Date(data.date) : new Date(),
      },
    });

    await prisma.activityLog.create({
      data: {
        userId,
        action: 'CREATE',
        entity: 'EXPENSE',
        entityId: expense.id,
        details: `Created expense: ${expense.category} - $${expense.amount}`,
      },
    });

    return expense;
  }

  async getAllExpenses(query) {
    const { page, limit, skip } = getPagination(query);
    const { search, category, vehicleId, tripId, startDate, endDate, sortBy = 'date', order = 'desc' } = query;

    const where = {
      ...(search && {
        OR: [
          { description: { contains: search, mode: 'insensitive' } },
          { vehicleId: { contains: search, mode: 'insensitive' } },
        ],
      }),
      ...(category && { category }),
      ...(vehicleId && { vehicleId }),
      ...(tripId && { tripId }),
      ...(startDate && endDate && {
        date: {
          gte: new Date(startDate),
          lte: new Date(endDate),
        },
      }),
    };

    const [expenses, total] = await Promise.all([
      prisma.expense.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: order },
        include: {
          trip: {
            select: {
              id: true,
              origin: true,
              destination: true,
            },
          },
        },
      }),
      prisma.expense.count({ where }),
    ]);

    const pagination = getPaginationMeta(total, page, limit);

    return { expenses, pagination };
  }

  async getExpenseById(id) {
    const expense = await prisma.expense.findUnique({
      where: { id },
      include: {
        trip: {
          include: {
            vehicle: {
              select: {
                registrationNumber: true,
                model: true,
              },
            },
            driver: {
              select: {
                name: true,
              },
            },
          },
        },
      },
    });

    if (!expense) {
      throw new Error('Expense not found');
    }

    return expense;
  }

  async updateExpense(id, data, userId) {
    if (data.date) {
      data.date = new Date(data.date);
    }

    const expense = await prisma.expense.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
    });

    await prisma.activityLog.create({
      data: {
        userId,
        action: 'UPDATE',
        entity: 'EXPENSE',
        entityId: expense.id,
        details: `Updated expense: ${expense.category}`,
      },
    });

    return expense;
  }

  async deleteExpense(id, userId) {
    const expense = await prisma.expense.findUnique({ where: { id } });

    if (!expense) {
      throw new Error('Expense not found');
    }

    await prisma.expense.delete({
      where: { id },
    });

    await prisma.activityLog.create({
      data: {
        userId,
        action: 'DELETE',
        entity: 'EXPENSE',
        entityId: id,
        details: `Deleted expense: ${expense.category} - $${expense.amount}`,
      },
    });
  }

  async getExpenseSummary(startDate, endDate) {
    const where = {
      date: {
        gte: new Date(startDate),
        lte: new Date(endDate),
      },
    };

    const [totalExpenses, categoryBreakdown] = await Promise.all([
      prisma.expense.aggregate({
        where,
        _sum: {
          amount: true,
        },
        _count: true,
      }),
      prisma.expense.groupBy({
        by: ['category'],
        where,
        _sum: {
          amount: true,
        },
        _count: true,
      }),
    ]);

    return {
      total: totalExpenses._sum.amount || 0,
      count: totalExpenses._count,
      byCategory: categoryBreakdown,
    };
  }

  async getVehicleExpenses(vehicleId, startDate, endDate) {
    const where = {
      vehicleId,
      date: {
        gte: new Date(startDate),
        lte: new Date(endDate),
      },
    };

    const expenses = await prisma.expense.findMany({
      where,
      orderBy: { date: 'desc' },
    });

    const total = await prisma.expense.aggregate({
      where,
      _sum: {
        amount: true,
      },
    });

    return {
      expenses,
      total: total._sum.amount || 0,
    };
  }
}

module.exports = new ExpenseService();
