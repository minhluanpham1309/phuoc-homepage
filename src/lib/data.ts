import { parse } from 'yaml';
import cvRaw from '../data/cv.yml?raw';
import datasetsRaw from '../data/datasets.yml?raw';
import i18nRaw from '../data/i18n.yml?raw';
import newsRaw from '../data/news.yml?raw';
import profileRaw from '../data/profile.yml?raw';
import projectsRaw from '../data/projects.yml?raw';
import publicationsRaw from '../data/publications.yml?raw';
import serviceRaw from '../data/service.yml?raw';
import studentsRaw from '../data/students.yml?raw';

// Trang admin có thể lưu ô trống thành '' hoặc null, nên mọi trường đều coi là có thể thiếu.
type Text = string | null | undefined;

export interface Profile {
  name: string;
  name_native?: Text;
  title_prefix?: Text;
  title_prefix_vi?: Text;
  highlight_name?: Text;
  position?: Text;
  position_vi?: Text;
  roles: string[];
  roles_vi: string[];
  affiliation?: Text;
  affiliation_vi?: Text;
  affiliation_url?: Text;
  lab?: Text;
  lab_vi?: Text;
  lab_url?: Text;
  email?: Text;
  location?: Text;
  location_vi?: Text;
  photo?: Text;
  cv_pdf?: Text;
  headline?: Text;
  headline_vi?: Text;
  summary?: Text;
  summary_vi?: Text;
  bio?: Text;
  bio_vi?: Text;
  interests: string[];
  interests_vi: string[];
  links: Record<string, Text>;
}

export interface Publication {
  title: string;
  authors: string;
  venue?: Text;
  venue_short?: Text;
  year: number;
  type?: Text;
  indexing?: Text;
  status?: Text;
  selected?: boolean | null;
  doi?: Text;
  url?: Text;
  pdf?: Text;
  code?: Text;
  dataset?: Text;
  abstract?: Text;
  bibtex?: Text;
}

export interface Dataset {
  name: string;
  area: string;
  area_vi?: Text;
  url?: Text;
  description?: Text;
  description_vi?: Text;
  cite?: Text;
  doi?: Text;
}

export interface Project {
  title: string;
  period?: Text;
  role?: Text;
  role_vi?: Text;
  funding?: Text;
  funding_vi?: Text;
  kind?: Text;
  url?: Text;
  summary?: Text;
  summary_vi?: Text;
}

export interface Student {
  name: string;
  level: string;
  institution?: Text;
  institution_vi?: Text;
  status?: Text;
  year?: string | number | null;
  thesis?: Text;
}

export interface NewsItem {
  date: string;
  text: string;
  text_vi?: Text;
}

export interface ServiceItem {
  name: string;
  name_vi?: Text;
}

/** Một dòng trong CV: các trường tuỳ theo mục (degree, title, institution, ...). */
export type CvEntry = Record<string, Text>;
type CvSection = 'education' | 'experience' | 'grants' | 'awards' | 'service' | 'skills';

const list = <T>(value: T[] | null | undefined): T[] => value ?? [];

const rawProfile = parse(profileRaw);
export const profile: Profile = {
  ...rawProfile,
  roles: list(rawProfile.roles),
  roles_vi: list(rawProfile.roles_vi),
  interests: list(rawProfile.interests),
  interests_vi: list(rawProfile.interests_vi),
  links: rawProfile.links ?? {},
};

export const publications = list<Publication>(parse(publicationsRaw)?.publications);
export const datasets = list<Dataset>(parse(datasetsRaw)?.datasets);
export const projects = list<Project>(parse(projectsRaw)?.projects);
export const students = list<Student>(parse(studentsRaw)?.students);

/** Tin tức, mới nhất trước. */
export const news = list<NewsItem>(parse(newsRaw)?.news)
  .map((item) => ({ ...item, date: String(item.date) }))
  .sort((a, b) => a.date.localeCompare(b.date))
  .reverse();

const rawService = parse(serviceRaw) ?? {};
export const service = {
  programCommittees: list<ServiceItem>(rawService.program_committees),
  journalReviewer: list<ServiceItem>(rawService.journal_reviewer),
  conferenceReviewer: list<ServiceItem>(rawService.conference_reviewer),
  administration: list<ServiceItem>(rawService.administration),
};

const rawCv = parse(cvRaw) ?? {};
export const cv: Record<CvSection, CvEntry[]> = {
  education: list(rawCv.education),
  experience: list(rawCv.experience),
  grants: list(rawCv.grants),
  awards: list(rawCv.awards),
  service: list(rawCv.service),
  skills: list(rawCv.skills),
};

export const i18n: Record<string, { en: string; vi: string }> = parse(i18nRaw);

/** Sắp theo năm giảm dần; trong cùng một năm, mục nằm sau trong file hiện trước. */
export const byYearDesc = <T extends { year?: string | number | null }>(items: T[]) =>
  [...items].sort((a, b) => Number(a.year) - Number(b.year)).reverse();

const TYPES = ['journal', 'conference', 'national'];
export const pubType = (pub: Publication) => (pub.type && TYPES.includes(pub.type) ? pub.type : 'other');
export const countType = (pubs: Publication[], type: string) => pubs.filter((p) => pubType(p) === type).length;
