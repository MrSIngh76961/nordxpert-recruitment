export type TradeCategory =
  | "Welding"
  | "CNC Operators"
  | "Pipefitters"
  | "Electrical Technicians"
  | "Mechanical Workers";

export type EmploymentType =
  | "Full-Time"
  | "Contract"
  | "Project-Based"
  | "Permanent";

export type ExperienceLevel =
  | "Entry Level (1-2 yrs)"
  | "Mid Level (3-5 yrs)"
  | "Senior (5+ yrs)"
  | "Lead / Specialist";

export interface ScreeningQuestion {
  id: string;
  question: string;
  type: "text" | "select" | "yesno";
  options?: string[];
  required: boolean;
  placeholder?: string;
}

export interface Job {
  id: string;
  slug: string;
  reference: string;
  title: string;
  category: TradeCategory;
  location: string;
  country: string;
  employmentType: EmploymentType;
  experienceLevel: ExperienceLevel;
  salaryRange?: string;
  featured: boolean;
  postedDate: string;
  shortDescription: string;
  overview: string;
  projectInfo: string;
  responsibilities: string[];
  requirements: string[];
  certifications: string[];
  languages: string[];
  additionalInfo: {
    workingHours: string;
    contractDuration: string;
    startDate: string;
    benefits: string[];
  };
  screeningQuestions: ScreeningQuestion[];
}

export interface ApplicationFormData {
  // Step 1: Personal Details
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  whatsapp: string;
  country: string;
  // Step 2: Professional Details
  trade: string;
  yearsExperience: string;
  skills: string;
  certifications: string;
  availability: string;
  // Step 3: Screening Questions
  screeningAnswers: Record<string, string>;
  // Step 4: CV Upload
  cvFileName: string;
  cvFileSize: number;
  cvFileType: string;
  // Step 5: Consent & Submit
  consentPrivacyAndApplication: boolean;
  consentFutureOpportunities: boolean;
}

export type ApplicationStatus =
  | "Received"
  | "Screening"
  | "Recruiter Review"
  | "Awaiting Candidate Information"
  | "Approved"
  | "Presented to Client"
  | "Client Feedback";

export interface CandidateApplication {
  id: string;
  reference: string;
  jobSlug: string;
  jobTitle: string;
  location: string;
  appliedDate: string;
  status: ApplicationStatus;
  lastUpdated: string;
  recruiterNote?: string;
}

export interface CandidateProfile {
  fullName: string;
  email: string;
  phone: string;
  whatsapp: string;
  country: string;
  primaryTrade: TradeCategory;
  yearsExperience: string;
  availabilityStatus: "Immediately Available" | "2 Weeks Notice" | "1 Month Notice" | "Not Currently Looking";
  skills: string[];
  certifications: string[];
  languages: string[];
  cvFileName: string;
  cvUploadedAt: string;
}

export interface FAQItem {
  id: string;
  category:
    | "General Recruitment"
    | "Application & CV"
    | "Qualifications & Certifications"
    | "International Employment"
    | "Privacy & Personal Data";
  question: string;
  answer: string;
}
