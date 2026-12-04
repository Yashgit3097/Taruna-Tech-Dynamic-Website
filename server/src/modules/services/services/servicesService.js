import { buildPartialPatch } from '../../../common/utils/patchHelper.js';
import { servicesRepository } from '../repositories/servicesRepository.js';

const ALLOWED_KEYS = [
  'servicesHeroBgVideoUrl',
  'servicesHeroBadge',
  'servicesHeroTitle',
  'servicesHeroTitleHighlight',
  'servicesHeroDescription',
  'servicesHeroSubnote',
  'servicesPerfStat1Value',
  'servicesPerfStat1Label',
  'servicesPerfStat1Sub',
  'servicesPerfStat2Value',
  'servicesPerfStat2Label',
  'servicesPerfStat2Sub',
  'servicesPerfRoi',
  'servicesProcessBadge',
  'servicesProcessTitle',
  'servicesProcessTitleHighlight',
  'servicesProcessSubtitle',
  'servicesProcessSteps',
  'servicesCtaTitle',
  'servicesCtaSubtitle',
  'servicesCtaButtonLabel',
];

export const servicesService = {
  getPageData: () => servicesRepository.getPageData(),
  patchSettings: (body) => servicesRepository.patchSettings(buildPartialPatch(body, ALLOWED_KEYS)),
  create: (body) => {
    const payload = { ...body };
    delete payload.id;
    return servicesRepository.create(payload);
  },
  update: (id, body) => {
    const payload = { ...body };
    delete payload.id;
    return servicesRepository.update(Number(id), payload);
  },
  remove: async (id) => {
    await servicesRepository.remove(Number(id));
    return { success: true };
  },
};
