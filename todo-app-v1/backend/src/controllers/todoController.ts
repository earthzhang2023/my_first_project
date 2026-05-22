import { Response } from 'express';
import db from '../config/database';
import { formatResponse } from '../utils';
import { AuthRequest } from '../middleware/auth';

export const getAll = (req: AuthRequest, res: Response): void => {
  try {
    const userId = req.user!.id;
    const { category, priority, completed, search } = req.query;

    let query = 'SELECT * FROM todos WHERE user_id = ?';
    const params: unknown[] = [userId];

    if (category && category !== 'all') {
      query += ' AND category = ?';
      params.push(category);
    }

    if (priority && priority !== 'all') {
      query += ' AND priority = ?';
      params.push(priority);
    }

    if (completed !== undefined && completed !== 'all') {
      query += ' AND completed = ?';
      params.push(completed === 'true' ? 1 : 0);
    }

    if (search) {
      query += ' AND (title LIKE ? OR description LIKE ?)';
      const pattern = `%${search}%`;
      params.push(pattern, pattern);
    }

    query += ' ORDER BY created_at DESC';

    const todos = db.prepare(query).all(...params);

    const stats = getStatsForUser(userId);

    res.json(formatResponse(true, { todos, stats }));
  } catch (error) {
    res.status(500).json(formatResponse(false, undefined, 'Failed to fetch todos'));
  }
};

export const getStats = (req: AuthRequest, res: Response): void => {
  try {
    const userId = req.user!.id;
    const stats = getStatsForUser(userId);
    res.json(formatResponse(true, stats));
  } catch (error) {
    res.status(500).json(formatResponse(false, undefined, 'Failed to fetch stats'));
  }
};

function getStatsForUser(userId: number) {
  const total = db.prepare('SELECT COUNT(*) as count FROM todos WHERE user_id = ?').get(userId) as { count: number };
  const completed = db.prepare('SELECT COUNT(*) as count FROM todos WHERE user_id = ? AND completed = 1').get(userId) as { count: number };
  const pending = db.prepare('SELECT COUNT(*) as count FROM todos WHERE user_id = ? AND completed = 0').get(userId) as { count: number };

  const byCategory = db.prepare(`
    SELECT category, COUNT(*) as count FROM todos WHERE user_id = ? GROUP BY category
  `).all(userId) as { category: string; count: number }[];

  const byPriority = db.prepare(`
    SELECT priority, COUNT(*) as count FROM todos WHERE user_id = ? GROUP BY priority
  `).all(userId) as { priority: string; count: number }[];

  const byCategoryMap: Record<string, number> = {};
  byCategory.forEach((row) => { byCategoryMap[row.category] = row.count; });

  const byPriorityMap: Record<string, number> = {};
  byPriority.forEach((row) => { byPriorityMap[row.priority] = row.count; });

  return {
    total: total.count,
    completed: completed.count,
    pending: pending.count,
    by_category: byCategoryMap,
    by_priority: byPriorityMap
  };
}

export const create = (req: AuthRequest, res: Response): void => {
  try {
    const userId = req.user!.id;
    const { title, description, category, priority, due_date } = req.body;

    if (!title) {
      res.status(400).json(formatResponse(false, undefined, 'Title is required'));
      return;
    }

    const validCategories = ['work', 'life', 'study'];
    const validPriorities = ['high', 'medium', 'low'];

    const todoCategory = validCategories.includes(category) ? category : 'life';
    const todoPriority = validPriorities.includes(priority) ? priority : 'medium';

    const result = db.prepare(
      'INSERT INTO todos (user_id, title, description, category, priority, due_date) VALUES (?, ?, ?, ?, ?, ?)'
    ).run(userId, title, description || '', todoCategory, todoPriority, due_date || null);

    const todo = db.prepare('SELECT * FROM todos WHERE id = ?').get(result.lastInsertRowid);

    res.status(201).json(formatResponse(true, todo));
  } catch (error) {
    res.status(500).json(formatResponse(false, undefined, 'Failed to create todo'));
  }
};

export const update = (req: AuthRequest, res: Response): void => {
  try {
    const userId = req.user!.id;
    const { id } = req.params;
    const { title, description, category, priority, due_date, completed } = req.body;

    const existing = db.prepare('SELECT * FROM todos WHERE id = ? AND user_id = ?').get(id, userId);
    if (!existing) {
      res.status(404).json(formatResponse(false, undefined, 'Todo not found'));
      return;
    }

    const e = existing as Record<string, unknown>;
    const validCategories = ['work', 'life', 'study'];
    const validPriorities = ['high', 'medium', 'low'];

    const updatedTitle = title !== undefined ? title : e.title;
    const updatedDescription = description !== undefined ? description : e.description;
    const updatedCategory = validCategories.includes(category) ? category : e.category;
    const updatedPriority = validPriorities.includes(priority) ? priority : e.priority;
    const updatedDueDate = due_date !== undefined ? due_date : e.due_date;
    const updatedCompleted = completed !== undefined ? (completed ? 1 : 0) : e.completed;

    db.prepare(
      'UPDATE todos SET title = ?, description = ?, category = ?, priority = ?, completed = ?, due_date = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?'
    ).run(updatedTitle, updatedDescription, updatedCategory, updatedPriority, updatedCompleted, updatedDueDate, id, userId);

    const todo = db.prepare('SELECT * FROM todos WHERE id = ?').get(id);

    res.json(formatResponse(true, todo));
  } catch (error) {
    res.status(500).json(formatResponse(false, undefined, 'Failed to update todo'));
  }
};

export const deleteTodo = (req: AuthRequest, res: Response): void => {
  try {
    const userId = req.user!.id;
    const { id } = req.params;

    const existing = db.prepare('SELECT id FROM todos WHERE id = ? AND user_id = ?').get(id, userId);
    if (!existing) {
      res.status(404).json(formatResponse(false, undefined, 'Todo not found'));
      return;
    }

    db.prepare('DELETE FROM todos WHERE id = ? AND user_id = ?').run(id, userId);

    res.json(formatResponse(true, { message: 'Todo deleted successfully' }));
  } catch (error) {
    res.status(500).json(formatResponse(false, undefined, 'Failed to delete todo'));
  }
};

export const toggle = (req: AuthRequest, res: Response): void => {
  try {
    const userId = req.user!.id;
    const { id } = req.params;

    const existing = db.prepare('SELECT completed FROM todos WHERE id = ? AND user_id = ?').get(id, userId) as { completed: number } | undefined;
    if (!existing) {
      res.status(404).json(formatResponse(false, undefined, 'Todo not found'));
      return;
    }

    const newCompleted = existing.completed === 1 ? 0 : 1;

    db.prepare(
      'UPDATE todos SET completed = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?'
    ).run(newCompleted, id, userId);

    const todo = db.prepare('SELECT * FROM todos WHERE id = ?').get(id);

    res.json(formatResponse(true, todo));
  } catch (error) {
    res.status(500).json(formatResponse(false, undefined, 'Failed to toggle todo'));
  }
};
