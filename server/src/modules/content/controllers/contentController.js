import { AppError } from '../../../common/errors/AppError.js';
import { contentService } from '../services/contentService.js';

export const contentController = {
  async getContent(_req, res, next) {
    try {
      const data = await contentService.getAllContent();
      res.json(data);
    } catch (err) {
      next(err);
    }
  },

  uploadMedia(req, res, next) {
    if (!req.file) return next(new AppError('No file uploaded', 400));
    res.json({
      url: `/uploads/${req.file.filename}`,
      filename: req.file.filename,
      mimetype: req.file.mimetype,
    });
  },

  async updateSettings(req, res, next) {
    try {
      const settings = await contentService.updateSettings(req.body);
      res.json({ settings });
    } catch (err) {
      next(err);
    }
  },

  async createItem(req, res, next) {
    try {
      const item = await contentService.createItem(req.params.resource, req.body);
      res.status(201).json({ item });
    } catch (err) {
      next(err);
    }
  },

  async updateItem(req, res, next) {
    try {
      const item = await contentService.updateItem(req.params.resource, req.params.id, req.body);
      res.json({ item });
    } catch (err) {
      next(err);
    }
  },

  async deleteItem(req, res, next) {
    try {
      const result = await contentService.deleteItem(req.params.resource, req.params.id);
      res.json(result);
    } catch (err) {
      next(err);
    }
  },
};
