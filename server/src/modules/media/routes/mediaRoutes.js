import { Router } from 'express';
import { requireAuth } from '../../../common/middleware/authMiddleware.js';
import { uploadSingleMedia } from '../../../common/middleware/uploadMiddleware.js';
import { AppError } from '../../../common/errors/AppError.js';

const router = Router();

router.post('/admin/upload', requireAuth, uploadSingleMedia, (req, res, next) => {
  if (!req.file) return next(new AppError('No file uploaded', 400));
  res.json({
    url: `/uploads/${req.file.filename}`,
    filename: req.file.filename,
    mimetype: req.file.mimetype,
  });
});

export default router;
