import { AppError } from '../../../common/errors/AppError.js';
import { contentRepository } from '../repositories/contentRepository.js';

export const contentService = {
  getAllContent() {
    return contentRepository.getAllContent();
  },

  updateSettings(body) {
    const payload = { ...body };
    delete payload.id;
    delete payload.updatedAt;
    return contentRepository.updateSettings(payload);
  },

  createItem(resource, body) {
    const table = contentRepository.getTable(resource);
    if (!table) throw new AppError('Unknown resource', 404);
    const payload = { ...body };
    delete payload.id;
    return contentRepository.createItem(table, payload);
  },

  updateItem(resource, id, body) {
    const table = contentRepository.getTable(resource);
    if (!table) throw new AppError('Unknown resource', 404);
    const payload = { ...body };
    delete payload.id;
    return contentRepository.updateItem(table, Number(id), payload);
  },

  async deleteItem(resource, id) {
    const table = contentRepository.getTable(resource);
    if (!table) throw new AppError('Unknown resource', 404);
    await contentRepository.deleteItem(table, Number(id));
    return { success: true };
  },
};
