import type { Request, Response } from 'express';
import Article from '../models/Article.js';

export const createArticle = async (req: Request, res: Response) => {
  try {
    const article = new Article(req.body);
    await article.save();
    res.status(201).json(article);
  } catch (error: any) {
    res.status(400).json({ message: 'Error creating article', error: error.message });
  }
};

export const getArticles = async (req: Request, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string) || 10;
    const page = parseInt(req.query.page as string) || 1;
    const skip = (page - 1) * limit;

    const articles = await Article.find().sort({ createdAt: -1 }).limit(limit).skip(skip);
    const total = await Article.countDocuments();
    
    res.status(200).json({
      data: articles,
      page,
      totalPages: Math.ceil(total / limit),
      totalArticles: total
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching articles', error: error.message });
  }
};

export const getArticleById = async (req: Request, res: Response) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ message: 'Article not found' });
    }
    res.status(200).json(article);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching article', error: error.message });
  }
};
