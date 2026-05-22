import { Router } from 'express';
import { getAll, getStats, create, update, deleteTodo, toggle } from '../controllers/todoController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

router.use(authenticateToken);

router.get('/', getAll);
router.get('/stats', getStats);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', deleteTodo);
router.patch('/:id/toggle', toggle);

export default router;
