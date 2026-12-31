export const COMMUNITY_LINKS = {
  whatsapp: 'https://chat.whatsapp.com/D6ycyYpQCWFDedC5rY6IYt?mode=ems_copy_t',
  instagram: 'https://www.instagram.com/uxbrasilia/',
  linkedin: 'https://www.linkedin.com/company/uxbrasilia',
  youtube: 'https://www.youtube.com/@UXBrasilia',
} as const;

export interface CommunityMetric {
  value: string;
  label: string;
}

export const COMMUNITY_METRICS: CommunityMetric[] = [
  { value: '+400', label: 'designers no WhatsApp' },
  { value: '10+', label: 'encontros realizados no DF' },
  { value: '+600', label: 'participantes nos eventos' },
];
