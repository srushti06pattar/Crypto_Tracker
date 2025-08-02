import express from 'express';
import { getPortfolio, addCoin, deleteCoin } from '../controllers/portfoliocontroller.js'
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

router.get('/', verifyToken, getPortfolio);
router.post('/', verifyToken, addCoin);
router.delete('/:coinId', verifyToken, deleteCoin);

export default router;
