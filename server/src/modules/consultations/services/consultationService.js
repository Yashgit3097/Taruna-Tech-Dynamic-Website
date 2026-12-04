import { AppError } from '../../../common/errors/AppError.js';
import { consultationRepository } from '../repositories/consultationRepository.js';

export const consultationService = {
  async create({ fullName, email, phone, service, message }) {
    if (!fullName || !email) {
      throw new AppError('Full name and email are required', 400);
    }
    return consultationRepository.create({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone?.trim() || '',
      service: service?.trim() || '',
      message: message?.trim() || '',
    });
  },
  getAll() {
    return consultationRepository.findAll();
  },
  updateStatus(id, status) {
    return consultationRepository.updateStatus(Number(id), status);
  },
  async remove(id) {
    await consultationRepository.remove(Number(id));
    return { success: true };
  },
};
