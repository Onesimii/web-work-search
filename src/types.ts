/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Job {
  id: string;
  title: string;
  companyName: string;
  companyLogoUrl?: string; // Empty or mock image URL
  companyInitials: string;
  logoBg: string;
  salaryText: string;
  salaryMin: number; // in USD or converted SOM
  salaryMax: number;
  currency: 'USD' | 'KGS';
  location: string;
  jobType: 'Full-time' | 'Part-time' | 'Remote' | 'Project' | 'Internship' | 'Сменный';
  level: 'Entry' | 'Junior' | 'Middle' | 'Senior';
  description: string;
  requirements: string[];
  perks: {
    office: string;
    development: string;
  };
  recruiter: {
    name: string;
    avatarUrl: string;
    title: string;
  };
  companyDescription: string;
  category: 'IT' | 'Sales' | 'Marketing' | 'Design' | 'Service';
  datePosted: string; // e.g., "2 часа назад", "4 часа назад"
  address: string;
  officeBldg: string;
}

export interface Application {
  id: string;
  job: Job;
  status: 'applied' | 'reviewing' | 'interview' | 'rejected';
  progress: number; // percentage (e.g. 10, 33, 66)
  dateUpdated: string;
  feedback?: string;
  completed: boolean;
}

export interface Profile {
  name: string;
  title: string;
  avatarUrl: string;
  email: string;
  location: string;
  isPro: boolean;
  resumeFile: {
    name: string;
    updatedAt: string;
    size: string;
  };
  videoFile: {
    name: string;
    updatedAt: string;
    size: string;
  };
  monthlyViews: number;
  activityPercentage: number;
}

export interface SearchFilters {
  query: string;
  category: string;
  salaryMin: number;
  salaryMax: number;
  types: string[]; // array of selected job types
  levels: string[]; // array of experience levels
}
