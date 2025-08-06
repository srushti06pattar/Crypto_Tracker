import express from 'express';
import {getWatchlist,addCoinToWatchlist,removeCoinFromWatchlist}from '../controllers/watchlistController.js';
import {verifyToken } from '../middleware/auth.js';

const watchlistRouter=express.Router();

watchlistRouter.get('/',verifyToken,getWatchlist);
watchlistRouter.post('/add',verifyToken,addCoinToWatchlist);
watchlistRouter.delete('/remove/:coinId',verifyToken,removeCoinFromWatchlist);

export default watchlistRouter;
