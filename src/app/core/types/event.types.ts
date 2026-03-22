export interface Speaker {
  id: number;
  name: string;
  position: string;
  company: string;
  photoUrl: string;
  bio: string;
}

export interface ProgramSlot {
  id: number;
  time: string;
  title: string;
  speaker: string;
  description: string;
  tags: string[];
}

export interface EventInfo {
  title: string;
  date: string;
  address: string;
  description: string;
  longDescription: string;
  contactEmail: string;
  contactPhone: string;
  mapUrl: string;
}

export interface RegistrationForm {
  name: string;
  email: string;
  phone: string;
}

export type FormStatus = 'idle' | 'loading' | 'success' | 'error';

export interface NavLink {
  label: string;
  fragment: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}
