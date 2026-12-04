import { Router } from 'express';
import { requireAuth } from '../../../common/middleware/authMiddleware.js';
import { uploadSingleMedia } from '../../../common/middleware/uploadMiddleware.js';
import { contentController } from '../controllers/contentController.js';

const router = Router();

router.get('/content', contentController.getContent);
router.post('/admin/upload', requireAuth, uploadSingleMedia, contentController.uploadMedia);
router.put('/admin/settings', requireAuth, contentController.updateSettings);
router.post('/admin/:resource', requireAuth, contentController.createItem);
router.put('/admin/:resource/:id', requireAuth, contentController.updateItem);
router.delete('/admin/:resource/:id', requireAuth, contentController.deleteItem);

export default router;
