import { Response } from 'express';
import bcrypt from 'bcryptjs';
import db from '../config/database';
import { formatResponse } from '../utils';
import { AuthRequest } from '../middleware/auth';

const SALT_ROUNDS = 10;

export const getProfile = (req: AuthRequest, res: Response): void => {
  try {
    const userId = req.user!.id;

    const user = db.prepare(
      'SELECT id, username, created_at, updated_at FROM users WHERE id = ?'
    ).get(userId);

    if (!user) {
      res.status(404).json(formatResponse(false, undefined, 'User not found'));
      return;
    }

    res.json(formatResponse(true, user));
  } catch (error) {
    res.status(500).json(formatResponse(false, undefined, 'Failed to fetch profile'));
  }
};

export const updateProfile = (req: AuthRequest, res: Response): void => {
  try {
    const userId = req.user!.id;
    const { username } = req.body;

    if (!username) {
      res.status(400).json(formatResponse(false, undefined, 'Username is required'));
      return;
    }

    const existing = db.prepare('SELECT id FROM users WHERE username = ? AND id != ?').get(username, userId);
    if (existing) {
      res.status(409).json(formatResponse(false, undefined, 'Username already in use'));
      return;
    }

    db.prepare(
      'UPDATE users SET username = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
    ).run(username, userId);

    const user = db.prepare(
      'SELECT id, username, created_at, updated_at FROM users WHERE id = ?'
    ).get(userId);

    res.json(formatResponse(true, user));
  } catch (error) {
    res.status(500).json(formatResponse(false, undefined, 'Failed to update profile'));
  }
};

export const updatePassword = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.id;
    const { current_password, new_password } = req.body;

    if (!current_password || !new_password) {
      res.status(400).json(formatResponse(false, undefined, 'Current password and new password are required'));
      return;
    }

    if (new_password.length < 6) {
      res.status(400).json(formatResponse(false, undefined, 'New password must be at least 6 characters'));
      return;
    }

    const user = db.prepare('SELECT password_hash FROM users WHERE id = ?').get(userId) as { password_hash: string } | undefined;

    if (!user) {
      res.status(404).json(formatResponse(false, undefined, 'User not found'));
      return;
    }

    const isValidPassword = await bcrypt.compare(current_password, user.password_hash);
    if (!isValidPassword) {
      res.status(401).json(formatResponse(false, undefined, 'Current password is incorrect'));
      return;
    }

    const newHash = await bcrypt.hash(new_password, SALT_ROUNDS);

    db.prepare(
      'UPDATE users SET password_hash = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
    ).run(newHash, userId);

    res.json(formatResponse(true, { message: 'Password updated successfully' }));
  } catch (error) {
    res.status(500).json(formatResponse(false, undefined, 'Failed to update password'));
  }
};
