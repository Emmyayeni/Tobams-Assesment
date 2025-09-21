import { Router } from 'express';
import { createArticle, getArticles, getArticleById } from '../controllers/article.controller.js';

const router: Router = Router();

router.post('/', createArticle);
router.get('/', getArticles);
router.get('/:id', getArticleById);

export default router;
