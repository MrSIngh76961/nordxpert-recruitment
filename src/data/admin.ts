export interface AdminCandidate {
  id: string;
  name: string;
  initials: string;
  skill: string;
  location: string;
  availability: string;
  match: number;
  status: "Interested" | "Awaiting consent" | "Needs clarification" | "New match";
}

export const ADMIN_CANDIDATES: AdminCandidate[] = [
  {
    id: "cand-1",
    name: "Alexei Petrov",
    initials: "AP",
    skill: "TIG Welder · 6 years",
    location: "Poland",
    availability: "2 weeks",
    match: 96,
    status: "Interested",
  },
  {
    id: "cand-2",
    name: "Marko Ivanov",
    initials: "MI",
    skill: "TIG Welder · 8 years",
    location: "Romania",
    availability: "Available now",
    match: 91,
    status: "Awaiting consent",
  },
  {
    id: "cand-3",
    name: "Piotr Kowalski",
    initials: "PK",
    skill: "TIG / MIG · 5 years",
    location: "Poland",
    availability: "3 weeks",
    match: 88,
    status: "Needs clarification",
  },
  {
    id: "cand-4",
    name: "Dmitri Volkov",
    initials: "DV",
    skill: "CNC Operator · 7 years",
    location: "Lithuania",
    availability: "Available now",
    match: 84,
    status: "New match",
  },
  {
    id: "cand-5",
    name: "Stefan Marin",
    initials: "SM",
    skill: "Pipefitter · 9 years",
    location: "Romania",
    availability: "1 month",
    match: 82,
    status: "New match",
  },
];

export const ADMIN_VACANCIES = [
  {
    id: "vac-1",
    title: "TIG Welder",
    sector: "Industrial fabrication",
    location: "Germany",
    positions: 2,
    applicants: 18,
    status: "Published" as const,
  },
  {
    id: "vac-2",
    title: "CNC Operator",
    sector: "Precision manufacturing",
    location: "Netherlands",
    positions: 4,
    applicants: 31,
    status: "Published" as const,
  },
  {
    id: "vac-3",
    title: "Pipefitter",
    sector: "Industrial construction",
    location: "Belgium",
    positions: 3,
    applicants: 22,
    status: "Draft" as const,
  },
  {
    id: "vac-4",
    title: "Structural Welder",
    sector: "Shipbuilding",
    location: "Denmark",
    positions: 2,
    applicants: 14,
    status: "Published" as const,
  },
];

export const SCREENING_CHATS = [
  {
    id: "chat-1",
    name: "Alexei Petrov",
    initials: "AP",
    role: "TIG Welder",
    summary: "Replied · availability confirmed",
    time: "10:08",
    tone: "green" as const,
    messages: [
      {
        sender: "ai" as const,
        text: "Hello Alexei. We have a TIG welding project in Germany. Are you currently available?",
        meta: "AI assistant · 10:02",
      },
      {
        sender: "candidate" as const,
        text: "Yes, I can start in two weeks. I have 6 years of TIG experience.",
        meta: "Candidate · 10:05",
      },
      {
        sender: "ai" as const,
        text: "Thank you. Do you hold a current TIG welding certificate, and have you reviewed the project terms?",
        meta: "AI assistant · 10:05",
      },
      {
        sender: "candidate" as const,
        text: "My certificate is valid until next year. Please send me the project details.",
        meta: "Candidate · 10:08",
      },
      {
        sender: "ai" as const,
        text: "Certainly. I have sent the project details. Please confirm whether you accept the terms and approve us sharing your profile with this client.",
        meta: "AI assistant · 10:08",
      },
    ],
  },
  {
    id: "chat-2",
    name: "Marko Ivanov",
    initials: "MI",
    role: "TIG Welder",
    summary: "Project terms sent · awaiting reply",
    time: "09:42",
    tone: "amber" as const,
    messages: [
      {
        sender: "ai" as const,
        text: "Hello Marko, thank you for applying for the Rotterdam TIG Welder project. Have you reviewed the shift schedule and terms?",
        meta: "AI assistant · 09:40",
      },
      {
        sender: "ai" as const,
        text: "Please reply YES to confirm client-specific profile sharing.",
        meta: "AI assistant · 09:42",
      },
    ],
  },
  {
    id: "chat-3",
    name: "Piotr Kowalski",
    initials: "PK",
    role: "TIG Welder",
    summary: "Clarification required",
    time: "09:25",
    tone: "amber" as const,
    messages: [
      {
        sender: "ai" as const,
        text: "Hi Piotr, could you confirm the expiry date on your EN ISO 9606-1 certificate?",
        meta: "AI assistant · 09:25",
      },
    ],
  },
  {
    id: "chat-4",
    name: "Dmitri Volkov",
    initials: "DV",
    role: "CNC Operator",
    summary: "No response · reminder scheduled",
    time: "Yesterday",
    tone: "red" as const,
    messages: [
      {
        sender: "ai" as const,
        text: "Hello Dmitri, are you available for a 5-axis Heidenhain role in Munich?",
        meta: "AI assistant · Yesterday",
      },
    ],
  },
];

export const FUNNEL_METRICS = [
  { label: "Applications", count: 184, pct: 100 },
  { label: "AI matched", count: 126, pct: 69 },
  { label: "Contacted", count: 82, pct: 45 },
  { label: "Interested", count: 54, pct: 29 },
  { label: "Recruiter approved", count: 32, pct: 17 },
  { label: "Sent to client", count: 24, pct: 13 },
];
