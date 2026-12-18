export interface CareerItem {
  title: string;
  company: string;
  period: string;
  summary?: string;
  isCurrent?: boolean;
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
}

export interface PublicationItem {
  title: string;
  year: string;
}

export interface Alumnus {
  id: string;
  fullName: string;
  batchYear: string;
  degree: string;
  field: string;
  jobTitle: string;
  company: string;
  cityCountry: string;
  email: string;
  phone?: string;
  photoUri?: string;
  linkedInUrl?: string;
  githubUrl?: string;
  portfolioUrl?: string;
  scholarUrl?: string;
  researchGateUrl?: string;
  websiteUrl?: string;
  about: string;
  career: CareerItem[];
  education: EducationItem[];
  publications: PublicationItem[];
  skills: string[];
  openToMentoring: boolean;
  featured?: boolean;
}

export interface DepartmentEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  speaker: string;
  batchTag: string;
  description: string;
  category: 'Colloquium' | 'Reunion' | 'Career Talk' | 'Workshop';
}

export interface DepartmentConfig {
  universityName: string;
  hodName: string;
  hodEmail: string;
  hodPasscode: string;
}

export type DirectoryFilterMode = 'All' | 'Batch' | 'Company' | 'Field';

export interface DirectoryFilterState {
  query: string;
  mode: DirectoryFilterMode;
  selectedValue: string;
  batchQuery: string;
  companyQuery: string;
  fieldQuery: string;
}
