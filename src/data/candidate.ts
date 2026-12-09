import { ApplicationStatus, CandidateApplication, CandidateProfile } from "@/types";

export const APPLICATION_STATUS_PIPELINE: ApplicationStatus[] = [
  "Received",
  "Screening",
  "Recruiter Review",
  "Awaiting Candidate Information",
  "Approved",
  "Presented to Client",
  "Client Feedback",
];

export const MOCK_CANDIDATE_PROFILE: CandidateProfile = {
  fullName: "Marek Kowalski",
  email: "marek.kowalski@example.eu",
  phone: "+48 602 341 890",
  whatsapp: "+48 602 341 890",
  country: "Poland",
  primaryTrade: "Welding",
  yearsExperience: "7 years",
  availabilityStatus: "2 Weeks Notice",
  skills: [
    "TIG Welding (141) Stainless & Duplex",
    "Orbital Pipe Welding",
    "Isometric Drawing Reading",
    "Argon Purging & Root Pass",
    "MIG/MAG (135/136)",
  ],
  certifications: [
    "EN ISO 9606-1 (141) FM5 — Valid until 08/2027",
    "VCA VOL Safety Certificate — Valid",
    "EN 1591-4 Flange Management",
  ],
  languages: ["Polish (Native)", "English (B2)", "German (A2)"],
  cvFileName: "Marek_Kowalski_TIG_Welder_CV_2026.pdf",
  cvUploadedAt: "2026-12-02",
};

export const MOCK_CANDIDATE_APPLICATIONS: CandidateApplication[] = [
  {
    id: "app-1",
    reference: "APP-NX-84920",
    jobSlug: "certified-tig-pipe-welder-rotterdam",
    jobTitle: "Certified TIG / Orbital Pipe Welder (Stainless Steel)",
    location: "Rotterdam, Netherlands",
    appliedDate: "2026-12-04",
    status: "Presented to Client",
    lastUpdated: "2026-12-08",
    recruiterNote:
      "Certificates verified by Nordxpert Lead Recruiter. Profile presented to Rotterdam site manager for mobilization slot.",
  },
  {
    id: "app-2",
    reference: "APP-NX-84715",
    jobSlug: "industrial-isometric-pipefitter-antwerp",
    jobTitle: "Industrial Isometric Pipefitter",
    location: "Antwerp, Belgium",
    appliedDate: "2026-11-28",
    status: "Recruiter Review",
    lastUpdated: "2026-12-05",
    recruiterNote:
      "Initial screening completed. Recruiter reviewing project start alignment.",
  },
  {
    id: "app-3",
    reference: "APP-NX-84203",
    jobSlug: "mig-mag-structural-welder-hamburg",
    jobTitle: "MIG/MAG & Flux-Cored Structural Welder (135/136)",
    location: "Hamburg, Germany",
    appliedDate: "2026-11-18",
    status: "Awaiting Candidate Information",
    lastUpdated: "2026-12-01",
    recruiterNote:
      "Please upload your updated 136 Flux-Cored certificate renewal scan to proceed to approval.",
  },
];
