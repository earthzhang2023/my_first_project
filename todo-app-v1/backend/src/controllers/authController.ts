import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../config/database';
import { formatResponse } from '../utils';

const SALT_ROUNDS = 10;
const JWT_SECRET = process.env.JWT_SECRET || 'default-secret';
const JWT_EXPIRES_IN = '24h';

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      res.status(400).json(formatResponse(false, undefined, 'Username and password are required'));
      return;
    }

    if (password.length < 6) {
      res.status(400).json(formatResponse(false, undefined, 'Password must be at least 6 characters'));
      return;
    }

    const existingUser = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
    if (existingUser) {
      res.status(409).json(formatResponse(false, undefined, 'Username already exists'));
      return;
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    const result = db.prepare(
      'INSERT INTO users (username, password_hash) VALUES (?, ?)'
    ).run(username, passwordHash);

    const token = jwt.sign(
      { id: result.lastInsertRowid, username },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    res.status(201).json(formatResponse(true, {
      id: result.lastInsertRowid,
      username,
      created_at: new Date().toISOString(),
      token
    }));
  } catch (error) {
    res.status(500).json(formatResponse(false, undefined, 'Failed to register user'));
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      res.status(400).json(formatResponse(false, undefined, 'Username and password are required'));
      return;
    }

    const user = db.prepare(
      'SELECT id, username, password_hash, created_at FROM users WHERE username = ?'
    ).get(username) as {
      id: number;
      username: string;
      password_hash: string;
      created_at: string;
    } | undefined;

    if (!user) {
      res.status(401).json(formatResponse(false, undefined, 'Invalid username or password'));
      return;
    }

    const isValidPassword = await bcrypt.compare(password, user.password_hash);
    if (!isValidPassword) {
      res.status(401).json(formatResponse(false, undefined, 'Invalid username or password'));
      return;
    }

    const token = jwt.sign(
      { id: user.id, username: user.username },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    res.json(formatResponse(true, {
      id: user.id,
      username: user.username,
      created_at: user.created_at,
      token
    }));
  } catch (error) {
    res.status(500).json(formatResponse(false, undefined, 'Failed to login'));
  }
};
