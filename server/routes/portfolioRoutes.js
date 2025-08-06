import express from 'express';
import { getPortfolio, tradeCoin, deleteCoin } from '../controllers/portfoliocontroller.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

router.get('/', verifyToken, getPortfolio);
router.post('/trade', verifyToken, tradeCoin);
router.delete('/:coinId', verifyToken, deleteCoin);

export default router;
