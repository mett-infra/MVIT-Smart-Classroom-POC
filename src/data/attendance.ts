import { lecturers, roster } from './mock'
import { seedSpaces } from './smartcampus'

/*
  Room attendance sample data (Day 3).
  Fictional people and check-ins for every sub room over the last 60 days, generated from a fixed seed so the
  same date always shows the same people. Today (Wed 21 Oct 2026) is "live": only check-ins up to the demo
  clock are shown, and people who have not left yet are counted in the live headcount.
  In production this comes from the attendance service (face recognition, card taps, QR check-in, people counters).
*/

export const ATT_TODAY = '2026-10-21'
export const ATT_DAYS = 60
const SEMESTER_START = '2026-09-07' // teaching week 1
const MAINT_FROM: Record<string, string> = { 'sp-lab1': '2026-10-12' }

export const HOLIDAYS: Record<string, string> = {
  '2026-08-26': 'Eid-e-Milad (holiday)',
  '2026-09-14': 'Ganesh Chaturthi (holiday)',
  '2026-10-02': 'Gandhi Jayanti (holiday)',
  '2026-10-20': 'Ayudha Puja and Vijayadashami (holiday)',
}

// ---------- helpers ----------
const hash = (s: string) => {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}
const rngOf = (seed: number) => {
  let a = seed || 1
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const pick = <T,>(r: () => number, xs: readonly T[]) => xs[Math.floor(r() * xs.length)]
const between = (r: () => number, a: number, b: number) => a + Math.floor(r() * (b - a + 1))

export const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}
export const fmtMin = (m: number) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`

const isoToDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d))
}
const dateToIso = (d: Date) => d.toISOString().slice(0, 10)
export const weekdayOf = (iso: string) => isoToDate(iso).getUTCDay() // 0 Sun .. 6 Sat

/** The last 60 days, oldest first, ending today. */
export function attendanceDates(): string[] {
  const end = isoToDate(ATT_TODAY)
  return Array.from({ length: ATT_DAYS }, (_, i) => dateToIso(new Date(end.getTime() - (ATT_DAYS - 1 - i) * 86400000)))
}

export function fmtDay(iso: string, style: 'long' | 'short' = 'long') {
  return isoToDate(iso).toLocaleDateString('en-GB', style === 'long' ? { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' } : { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' })
}

// ---------- people ----------
export type PersonRole = 'Student' | 'Lecturer' | 'Staff' | 'Visitor'

export interface Person {
  id: string
  name: string
  role: PersonRole
  idNo: string
  faculty: string
  programme: string
  grp?: string // which student pool the person belongs to (used to build class cohorts)
  year?: number
  email: string
  color: string
  rel: number // how reliably a student attends, used to pick who comes each day
}

const FAC = {
  fsktm: 'Computer Science group (CSE, ISE, AI & ML)',
  eng: 'Engineering group (ECE, EEE, Mechanical, Civil)',
  fbe: 'Department of Management Studies (MBA)',
} as const
type Fac = keyof typeof FAC

const PROGRAMMES: Record<Fac, string[]> = {
  fsktm: ['B.E. Computer Science & Engineering', 'B.E. Information Science & Engineering', 'B.E. AI & Machine Learning', 'B.E. Computer Science & Engineering'],
  eng: ['B.E. Electronics & Communication', 'B.E. Electrical & Electronics', 'B.E. Mechanical Engineering', 'B.E. Civil Engineering'],
  fbe: ['MBA (Marketing)', 'MBA (Finance)', 'MBA (Human Resources)', 'MBA (Business Analytics)'],
}
const DEPT: Record<string, [string, string]> = {
  'B.E. Computer Science & Engineering': ['Department of Computer Science & Engineering', 'CS'],
  'B.E. Information Science & Engineering': ['Department of Information Science & Engineering', 'IS'],
  'B.E. AI & Machine Learning': ['Department of AI & Machine Learning', 'AI'],
  'B.E. Electronics & Communication': ['Department of Electronics & Communication Engineering', 'EC'],
  'B.E. Electrical & Electronics': ['Department of Electrical & Electronics Engineering', 'EE'],
  'B.E. Mechanical Engineering': ['Department of Mechanical Engineering', 'ME'],
  'B.E. Civil Engineering': ['Department of Civil Engineering', 'CV'],
}
const deptOf = (programme: string): [string, string] => DEPT[programme] ?? ['Department of Management Studies (MBA)', 'MB']

const FIRST_M = ['Aarav', 'Rohan', 'Aditya', 'Karthik', 'Rahul', 'Siddharth', 'Nikhil', 'Varun', 'Pranav', 'Abhishek', 'Akash', 'Manoj', 'Harsha', 'Chetan', 'Prajwal', 'Shreyas', 'Tejas', 'Sumanth', 'Darshan', 'Vishnu', 'Arjun', 'Mohammed Irfan', 'Sameer', 'Yash', 'Gautham', 'Kiran', 'Rakesh', 'Naveen', 'Suhas', 'Anirudh', 'Joel', 'Vivek']
const FIRST_F = ['Ananya', 'Sneha', 'Divya', 'Meghana', 'Pooja', 'Kavya', 'Ishita', 'Harini', 'Swathi', 'Nandini', 'Chaitra', 'Deepika', 'Shreya', 'Bhavana', 'Rachana', 'Spoorthi', 'Sahana', 'Varsha', 'Keerthana', 'Aishwarya', 'Tanvi', 'Ayesha', 'Nikita', 'Lavanya', 'Sinchana', 'Riya', 'Priyanka', 'Anusha', 'Shruti', 'Sanjana']
const SURNAMES = ['Rao', 'Reddy', 'Gowda', 'Shetty', 'Hegde', 'Kulkarni', 'Patil', 'Iyer', 'Nair', 'Menon', 'Sharma', 'Verma', 'Gupta', 'Joshi', 'Desai', 'Naik', 'Bhat', 'Kamath', 'Pai', 'Prasad', 'Murthy', 'Kumar', 'Singh', 'Jain', 'Pillai', 'Das', 'Mishra', 'Khan', 'D’Souza', 'Hiremath', 'Acharya', 'Shenoy', 'Rangan', 'Bose', 'Chatterjee', 'Yadav']
const COLORS = ['#2f55d4', '#0e8a7e', '#7a4bc2', '#c0601f', '#b2365f', '#2f7d32', '#1f6fb2', '#8a5a00']

function makeName(r: () => number) {
  const female = r() < 0.5
  const first = female ? pick(r, FIRST_F) : pick(r, FIRST_M)
  // Some students go by an initial, as is common in Karnataka (for example "Harsha K").
  return r() < 0.18 ? `${first} ${pick(r, SURNAMES)[0]}` : `${first} ${pick(r, SURNAMES)}`
}

const FAC_SIZE: Record<Fac, number> = { fsktm: 1100, eng: 1300, fbe: 600 }

let PEOPLE: Person[] | null = null
let BY_ID: Map<string, Person> | null = null

function people(): Person[] {
  if (PEOPLE) return PEOPLE
  const r = rngOf(20261021)
  const used = new Set<string>()
  const list: Person[] = []

  // The class roster from the lecturer portal (including the student persona) is part of CSE Block year 2.
  roster.forEach((s) => {
    used.add(s.name)
    list.push({ id: s.id, name: s.name, role: 'Student', idNo: s.matric, faculty: 'Department of Computer Science & Engineering', grp: 'fsktm', programme: s.programme, year: 3, email: `${s.matric}@student.college.example.in`, color: s.color, rel: Math.max(0.35, Math.min(1, s.attendance / 100)) })
  })

  ;(Object.keys(FAC_SIZE) as Fac[]).forEach((f) => {
    for (let i = 0; i < FAC_SIZE[f]; i++) {
      let name = makeName(r)
      for (let k = 0; k < 30 && used.has(name); k++) name = makeName(r)
      used.add(name)
      const year = f === 'fbe' ? 1 + (i % 2) : 1 + (i % 4)
      const programme = PROGRAMMES[f][i % PROGRAMMES[f].length]
      const [dept, code] = deptOf(programme)
      const matric = `AR${27 - year}${code}${String(100 + ((i * 7) % 900)).padStart(3, '0')}`
      list.push({
        id: `p-${f}-${i}`,
        name,
        role: 'Student',
        idNo: matric,
        faculty: dept,
        grp: f,
        programme,
        year,
        email: `${matric}@student.college.example.in`,
        color: COLORS[i % COLORS.length],
        rel: 0.55 + r() * 0.45,
      })
    }
  })

  const staff = (id: string, name: string, role: PersonRole, idNo: string, faculty: string, programme: string, color: string): Person => ({
    id,
    name,
    role,
    idNo,
    faculty,
    programme,
    email: `${name.toLowerCase().replace(/^(dr|prof|mr|ms|mrs)\.?\s+/g, '').replace(/^(dr|prof)\.?\s+/g, '').split(' ')[0]}.${idNo.slice(-3)}@college.example.in`,
    color,
    rel: 1,
  })
  lecturers.forEach((l, i) => list.push(staff(l.id, l.name, 'Lecturer', `FAC-CS-${String(1201 + i * 37).padStart(4, '0')}`, `Department of ${l.department}`, `${l.title}, ${l.department}`, l.color)))
  ;[
    ['E1', 'Dr. Ramesh Babu', 'Associate Professor, Mathematics', 'Department of Mathematics'],
    ['E2', 'Dr. Suresh Kamath', 'Associate Professor, Mechanical Engineering', 'Department of Mechanical Engineering'],
    ['E3', 'Dr. Anil Kumar Joshi', 'Professor and HOD, Electrical & Electronics Engineering', 'Department of Electrical & Electronics Engineering'],
    ['E4', 'Dr. Kavitha Raman', 'Assistant Professor, Electronics & Communication', 'Department of Electronics & Communication Engineering'],
    ['E5', 'Prof. Mahesh Patil', 'Professor, Civil Engineering', 'Department of Civil Engineering'],
  ].forEach(([id, n, p, d], i) => list.push(staff(id, n, 'Lecturer', `FAC-EN-${String(2311 + i * 41).padStart(4, '0')}`, d, p, COLORS[(i + 2) % 8])))
  ;[
    ['B1', 'Dr. Rekha Srinivasan', 'Associate Professor, Marketing'],
    ['B2', 'Dr. Sanjay Agarwal', 'Professor, Accounting and Finance'],
    ['B3', 'Dr. Nazia Sultana', 'Assistant Professor, Finance'],
  ].forEach(([id, n, p], i) => list.push(staff(id, n, 'Lecturer', `FAC-MB-${String(3407 + i * 29).padStart(4, '0')}`, FAC.fbe, p, COLORS[(i + 5) % 8])))
  ;[
    ['T1', 'Mr. Ravi Shankar', 'AV technician', 'Main Auditorium'],
    ['T2', 'Mr. Daniel Fernandes', 'AV technician', 'Main Auditorium'],
    ['T3', 'Mrs. Roopa Nagaraj', 'Events and placement coordinator', 'Training and Placement Office'],
    ['T4', 'Mr. Suresh Manickam', 'Lab instructor', 'Department of Computer Science & Engineering'],
    ['T5', 'Ms. Nayana Gowda', 'Lab instructor', 'Department of Electronics & Communication Engineering'],
  ].forEach(([id, n, p, f], i) => list.push(staff(id, n, 'Staff', `STF-${String(5102 + i * 23).padStart(4, '0')}`, f, p, COLORS[(i + 1) % 8])))

  PEOPLE = list
  BY_ID = new Map(list.map((p) => [p.id, p]))
  return list
}

export const personById = (id: string) => {
  people()
  return BY_ID!.get(id) ?? VISITORS.get(id)
}

// Visitors are created per event (fixed seed), for example employers at the career fair.
const VISITORS = new Map<string, Person>()
const ORGS = ['Kaveri Digital Pvt Ltd', 'Nandi Engineering Works', 'Deccan Analytics', 'Garuda Robotics', 'Tungabhadra Energy Pvt Ltd', 'Sahyadri Consulting', 'Vajra Semiconductors', 'Malnad FinTech', 'Hampi Infra Projects', 'Konkan Logistics']
function visitors(key: string, n: number): Person[] {
  const r = rngOf(hash(`v-${key}`))
  return Array.from({ length: n }, (_, i) => {
    const id = `v-${key}-${i}`
    const existing = VISITORS.get(id)
    if (existing) return existing
    const org = pick(r, ORGS)
    const p: Person = { id, name: makeName(r), role: 'Visitor', idNo: `VIS-${String(hash(id) % 90000 + 10000)}`, faculty: org, programme: pick(r, ['Talent acquisition', 'Engineering manager', 'Guest speaker', 'Industry partner', 'HR executive']), email: 'Registered through the event page', color: COLORS[i % 8], rel: 1 }
    VISITORS.set(id, p)
    return p
  })
}

// ---------- room timetables ----------
type Kind = 'Lecture' | 'Tutorial' | 'Lab' | 'Event' | 'Duty'
interface Slot {
  days: number[]
  start: string
  end: string
  code: string
  title: string
  kind: Kind
  host: string // person id of the lecturer
  fac: Fac
  year: number
  size: number // enrolled
  rate: number // share who attend in the room (hybrid classes also have online attendees)
  today?: number // exact in-room attendance for the demo day
  until?: string
}

const SLOTS: Record<string, Slot[]> = {
  'sp-r101': [
    { days: [1, 3], start: '08:00', end: '09:00', code: '22CS53', title: 'Design and Analysis of Algorithms', kind: 'Lecture', host: 'L2', fac: 'fsktm', year: 3, size: 156, rate: 0.86, today: 141 },
    { days: [2], start: '10:00', end: '12:00', code: '22MA31', title: 'Discrete Mathematical Structures', kind: 'Lecture', host: 'L5', fac: 'fsktm', year: 2, size: 168, rate: 0.84 },
    { days: [4], start: '14:00', end: '16:00', code: '22CS42', title: 'Database', kind: 'Lecture', host: 'L3', fac: 'fsktm', year: 2, size: 150, rate: 0.8 },
  ],
  'sp-r201': [
    { days: [1, 3], start: '10:00', end: '11:00', code: '22CS52', title: 'Operating Systems', kind: 'Lecture', host: 'L1', fac: 'fsktm', year: 3, size: 128, rate: 0.7, today: 84 },
    { days: [2], start: '14:00', end: '16:00', code: '22CS43', title: 'Probability and Statistics', kind: 'Lecture', host: 'L6', fac: 'fsktm', year: 2, size: 130, rate: 0.82 },
    { days: [5], start: '10:00', end: '12:00', code: '22CS32', title: 'Fundamentals of Programming', kind: 'Lecture', host: 'L6', fac: 'fsktm', year: 2, size: 155, rate: 0.85 },
  ],
  'sp-r301': [
    { days: [3], start: '10:00', end: '11:00', code: '22CS33', title: 'Data Structures and Applications', kind: 'Lecture', host: 'L5', fac: 'fsktm', year: 2, size: 170, rate: 0.7, today: 124 },
    { days: [3], start: '12:00', end: '13:00', code: '22CS56', title: 'Cloud Computing', kind: 'Lecture', host: 'L1', fac: 'fsktm', year: 3, size: 96, rate: 0.78 },
    { days: [1], start: '14:00', end: '16:00', code: '22CS72', title: 'Software Testing', kind: 'Lecture', host: 'L6', fac: 'fsktm', year: 4, size: 110, rate: 0.8 },
  ],
  'sp-lab1': [
    { days: [2], start: '10:00', end: '12:00', code: '22CS54', title: 'Introduction to Data Science, lab group 1', kind: 'Lab', host: 'L3', fac: 'fsktm', year: 3, size: 58, rate: 0.93, until: '2026-10-11' },
    { days: [4], start: '14:00', end: '16:00', code: '22CS52', title: 'Operating Systems, lab', kind: 'Lab', host: 'L1', fac: 'fsktm', year: 3, size: 56, rate: 0.92, until: '2026-10-11' },
  ],
  'sp-lab3': [
    { days: [3], start: '14:00', end: '16:00', code: '22CS54', title: 'Introduction to Data Science, lab', kind: 'Lab', host: 'L3', fac: 'fsktm', year: 3, size: 58, rate: 0.93 },
    { days: [1], start: '14:00', end: '16:00', code: '22CS32', title: 'Fundamentals of Programming, lab', kind: 'Lab', host: 'L6', fac: 'fsktm', year: 2, size: 55, rate: 0.9 },
    { days: [4], start: '10:00', end: '12:00', code: '22CS42', title: 'Database, lab', kind: 'Lab', host: 'L3', fac: 'fsktm', year: 2, size: 54, rate: 0.9 },
  ],
  'sp-tr2': [
    { days: [5], start: '09:00', end: '10:00', code: '22CS53', title: 'Design and Analysis of Algorithms, tutorial', kind: 'Tutorial', host: 'L2', fac: 'fsktm', year: 3, size: 38, rate: 0.86 },
    { days: [2], start: '11:00', end: '12:00', code: '22CS55', title: 'Software Project Management, tutorial', kind: 'Tutorial', host: 'L1', fac: 'fsktm', year: 3, size: 36, rate: 0.84 },
  ],
  'sp-ea1': [
    { days: [1, 3], start: '10:00', end: '12:00', code: '22MA11', title: 'Engineering Mathematics I', kind: 'Lecture', host: 'E1', fac: 'eng', year: 1, size: 214, rate: 0.78, today: 196 },
    { days: [2], start: '08:00', end: '10:00', code: '22EE12', title: 'Electrical Circuits', kind: 'Lecture', host: 'E4', fac: 'eng', year: 1, size: 220, rate: 0.8 },
    { days: [4], start: '14:00', end: '16:00', code: '22ME21', title: 'Statics', kind: 'Lecture', host: 'E2', fac: 'eng', year: 1, size: 200, rate: 0.79 },
  ],
  'sp-c12': [
    { days: [3], start: '10:00', end: '11:00', code: '22ME53', title: 'Thermodynamics tutorial', kind: 'Tutorial', host: 'E2', fac: 'eng', year: 3, size: 40, rate: 0.7, today: 23 },
    { days: [1], start: '15:00', end: '16:00', code: '22MA32', title: 'Engineering Mathematics III tutorial', kind: 'Tutorial', host: 'E1', fac: 'eng', year: 2, size: 38, rate: 0.82 },
    { days: [5], start: '09:00', end: '11:00', code: '22EE62', title: 'Power Systems seminar', kind: 'Tutorial', host: 'E3', fac: 'eng', year: 3, size: 30, rate: 0.86 },
  ],
  'sp-ea201': [
    { days: [3], start: '08:00', end: '10:00', code: '22EC44', title: 'Digital Systems design studio', kind: 'Tutorial', host: 'E4', fac: 'eng', year: 2, size: 46, rate: 0.9, today: 44 },
    { days: [2], start: '14:00', end: '16:00', code: '22EC54', title: 'Control Systems', kind: 'Lecture', host: 'E3', fac: 'eng', year: 3, size: 44, rate: 0.84 },
    { days: [4], start: '10:00', end: '12:00', code: '22CV81', title: 'Final year project workshop', kind: 'Tutorial', host: 'E5', fac: 'eng', year: 4, size: 40, rate: 0.82 },
  ],
  'sp-ea210': [
    { days: [3], start: '14:00', end: '17:00', code: '22EE43', title: 'Electronics lab, group A', kind: 'Lab', host: 'E4', fac: 'eng', year: 2, size: 36, rate: 0.94 },
    { days: [1], start: '09:00', end: '12:00', code: '22EE43', title: 'Electronics lab, group B', kind: 'Lab', host: 'E4', fac: 'eng', year: 2, size: 34, rate: 0.93 },
  ],
  'sp-eaud': [
    { days: [1], start: '14:00', end: '16:00', code: '22HS12', title: 'Engineering Ethics', kind: 'Lecture', host: 'E5', fac: 'eng', year: 1, size: 400, rate: 0.82 },
    { days: [4], start: '10:00', end: '12:00', code: '22HS41', title: 'Engineering Economics', kind: 'Lecture', host: 'E1', fac: 'eng', year: 2, size: 380, rate: 0.8 },
  ],
  'sp-eb110': [
    { days: [3], start: '11:00', end: '13:00', code: '22MA41', title: 'Numerical Methods', kind: 'Lecture', host: 'E1', fac: 'eng', year: 2, size: 190, rate: 0.83 },
    { days: [2], start: '10:00', end: '12:00', code: '22CV43', title: 'Fluid Mechanics', kind: 'Lecture', host: 'E5', fac: 'eng', year: 2, size: 180, rate: 0.81 },
    { days: [5], start: '08:00', end: '10:00', code: '22ME42', title: 'Mechanics of Materials', kind: 'Lecture', host: 'E2', fac: 'eng', year: 2, size: 186, rate: 0.78 },
  ],
  'sp-b204': [
    { days: [3], start: '10:00', end: '12:00', code: '22MBA32', title: 'Digital Marketing Analytics', kind: 'Lecture', host: 'B1', fac: 'fbe', year: 2, size: 48, rate: 0.85, today: 41 },
    { days: [1], start: '14:00', end: '16:00', code: '22MBA21', title: 'Consumer Behaviour', kind: 'Lecture', host: 'B1', fac: 'fbe', year: 2, size: 46, rate: 0.84 },
    { days: [4], start: '09:00', end: '11:00', code: '22MBA23', title: 'Management Accounting', kind: 'Lecture', host: 'B2', fac: 'fbe', year: 2, size: 44, rate: 0.86 },
  ],
}

interface EventDef {
  date: string
  room: string
  start: string
  end: string
  title: string
  host: string
  size: number
  mix: 'fresh' | 'all' | 'eng' | 'final'
  visitors?: number
  stay: 'whole' | 'browse' // a talk (people stay) or a fair (people come and go)
}

const EVENTS: EventDef[] = [
  ...['2026-09-01', '2026-09-02', '2026-09-03', '2026-09-04'].map((date, i): EventDef => ({ date, room: 'sp-ca', start: '08:30', end: '17:00', title: `First-year induction programme, day ${i + 1}`, host: 'T3', size: 1080 - i * 60, mix: 'fresh', stay: 'browse' })),
  { date: '2026-09-02', room: 'sp-eaud', start: '09:00', end: '12:00', title: 'Engineering departments welcome', host: 'E5', size: 372, mix: 'fresh', stay: 'whole' },
  { date: '2026-09-24', room: 'sp-ca', start: '14:00', end: '16:30', title: 'Guest lecture: AI and the future of work', host: 'T3', size: 540, mix: 'all', visitors: 40, stay: 'whole' },
  { date: '2026-10-08', room: 'sp-ca', start: '09:00', end: '16:00', title: 'Project exhibition', host: 'T3', size: 820, mix: 'all', visitors: 60, stay: 'browse' },
  { date: '2026-10-14', room: 'sp-eaud', start: '09:00', end: '11:00', title: 'Technical fest opening', host: 'E5', size: 396, mix: 'eng', stay: 'whole' },
  { date: '2026-10-17', room: 'sp-ca', start: '08:00', end: '13:00', title: 'Graduation day briefing', host: 'T3', size: 690, mix: 'final', stay: 'whole' },
  { date: '2026-10-21', room: 'sp-ca', start: '09:00', end: '17:00', title: 'Campus Placement Drive 2026', host: 'T3', size: 1380, mix: 'all', visitors: 140, stay: 'browse' },
  { date: '2026-10-21', room: 'sp-eaud', start: '09:30', end: '12:00', title: 'Industry talk: Smart manufacturing', host: 'E3', size: 384, mix: 'eng', visitors: 12, stay: 'whole' },
]

// ---------- day records ----------
export type Method = 'Face recognition' | 'Card tap' | 'QR check-in' | 'Event ticket' | 'Added by lecturer'
export type VisitStatus = 'On time' | 'Late' | 'Checked in' | 'On duty'

export interface Visit {
  personId: string
  sessionId: string
  inMin: number
  outMin: number | null // null while still in the room (today only)
  method: Method
  status: VisitStatus
}

export interface DaySession {
  id: string
  start: string
  end: string
  code: string
  title: string
  kind: Kind
  host: string
  expected: number
  state: 'Ended' | 'Live' | 'Upcoming'
}

export interface DayRecord {
  sessions: DaySession[]
  visits: Visit[]
  note?: string
}

const cohortCache = new Map<string, Person[]>()
function cohort(code: string, fac: Fac, year: number, size: number): Person[] {
  const key = `${code}-${fac}-${year}-${size}`
  const hit = cohortCache.get(key)
  if (hit) return hit
  const pool = people().filter((p) => p.role === 'Student' && p.grp === fac && p.year === year)
  const r = rngOf(hash(key))
  const shuffled = [...pool].sort(() => r() - 0.5)
  let list = shuffled.slice(0, size)
  if (code === '22CS52') {
    const rosterIds = new Set(roster.map((s) => s.id))
    list = [...pool.filter((p) => rosterIds.has(p.id)), ...shuffled.filter((p) => !rosterIds.has(p.id))].slice(0, size)
  }
  cohortCache.set(key, list)
  return list
}

/** Everyone enrolled in a course, as used for the room timetables. */
export function cohortFor(code: string): Person[] {
  const slot = Object.values(SLOTS)
    .flat()
    .find((s) => s.code === code && s.kind !== 'Lab')
  return slot ? cohort(slot.code, slot.fac, slot.year, slot.size) : []
}

/** Pick exactly n people, favouring the ones who attend reliably (weighted sampling). */
function choose(r: () => number, from: Person[], n: number) {
  return from
    .map((p) => ({ p, k: p.rel >= 1 ? 1 + r() : Math.pow(r(), 1 / p.rel) })) // rel 1 means never misses a class
    .sort((a, b) => b.k - a.k)
    .slice(0, Math.min(n, from.length))
    .map((x) => x.p)
}

const hasCamera = (roomId: string) => !!seedSpaces.find((s) => s.id === roomId)?.camera

function methodFor(r: () => number, roomId: string, kind: Kind): Method {
  if (kind === 'Event') return r() < 0.8 ? 'Event ticket' : 'Card tap'
  const x = r()
  // Rooms with a camera: face recognition, and the lecturer marks anyone the camera misses.
  if (hasCamera(roomId)) return x < 0.86 ? 'Face recognition' : 'Added by lecturer'
  return x < 0.78 ? 'Card tap' : x < 0.96 ? 'QR check-in' : 'Added by lecturer'
}

const fullCache = new Map<string, DayRecord>()

function buildDay(roomId: string, iso: string): DayRecord {
  const key = `${roomId}|${iso}`
  const hit = fullCache.get(key)
  if (hit) return hit
  const wd = weekdayOf(iso)
  const sessions: DaySession[] = []
  const visits: Visit[] = []
  let note: string | undefined
  const events = EVENTS.filter((e) => e.room === roomId && e.date === iso)
  const known = SLOTS[roomId] || roomId === 'sp-ca' || roomId === 'sp-ca-av'

  if (!known) note = 'No timetable or events are linked to this room yet, so there is no attendance.'
  else if (HOLIDAYS[iso]) note = `${HOLIDAYS[iso]}. No classes.`
  else if (MAINT_FROM[roomId] && iso >= MAINT_FROM[roomId]) note = 'Room under maintenance since 12 October. Its classes moved to CSE Lab 3.'

  const slots = !note && iso >= SEMESTER_START ? (SLOTS[roomId] ?? []).filter((s) => s.days.includes(wd) && (!s.until || iso <= s.until)) : []
  if (!note && !slots.length && !events.length && known) note = wd === 0 || wd === 6 ? 'Weekend. No classes were scheduled.' : iso < SEMESTER_START ? 'Semester break. Teaching week 1 starts on 7 September.' : 'No classes or events were scheduled in this room.'

  slots.forEach((s) => {
    const r = rngOf(hash(`${key}|${s.code}|${s.start}`))
    const id = `${s.code}-${s.start}`
    const st = toMin(s.start)
    const en = toMin(s.end)
    const friday = wd === 5 ? 0.93 : 1
    const n = iso === ATT_TODAY && s.today ? s.today : Math.round(s.size * s.rate * friday * (0.88 + r() * 0.12))
    sessions.push({ id, start: s.start, end: s.end, code: s.code, title: s.title, kind: s.kind, host: s.host, expected: s.size, state: 'Ended' })
    visits.push({ personId: s.host, sessionId: id, inMin: st - between(r, 6, 14), outMin: en + between(r, 3, 12), method: 'Card tap', status: 'On time' })
    if (s.kind === 'Lab') visits.push({ personId: s.fac === 'eng' ? 'T5' : 'T4', sessionId: id, inMin: st - 20, outMin: en + 15, method: 'Card tap', status: 'On duty' })
    choose(r, cohort(s.code, s.fac, s.year, s.size), n).forEach((p) => {
      const late = r() < 0.13
      const inMin = late ? st + between(r, 6, 28) : st - between(r, 0, 13)
      const early = r() < 0.04
      const outMin = early ? between(r, inMin + 20, en - 8) : en + between(r, -2, 9)
      visits.push({ personId: p.id, sessionId: id, inMin, outMin, method: methodFor(r, roomId, s.kind), status: late ? 'Late' : 'On time' })
    })
  })

  events.forEach((e) => {
    const r = rngOf(hash(`${key}|${e.title}`))
    const id = `EV-${e.start}`
    const st = toMin(e.start)
    const en = toMin(e.end)
    sessions.push({ id, start: e.start, end: e.end, code: 'Event', title: e.title, kind: 'Event', host: e.host, expected: e.size + (e.visitors ?? 0), state: 'Ended' })
    visits.push({ personId: e.host, sessionId: id, inMin: st - 45, outMin: en + 30, method: 'Card tap', status: 'On duty' })
    const pool = people().filter((p) => p.role === 'Student' && (e.mix === 'all' || (e.mix === 'fresh' && p.year === 1) || (e.mix === 'final' && (p.year ?? 0) >= 3) || (e.mix === 'eng' && p.grp === 'eng')))
    const guests = visitors(`${iso}-${roomId}`, e.visitors ?? 0)
    ;[...choose(r, pool, e.size), ...guests].forEach((p) => {
      let inMin: number
      let outMin: number
      if (e.stay === 'whole') {
        inMin = r() < 0.9 ? st - between(r, 0, 30) : st + between(r, 5, 30)
        outMin = r() < 0.07 ? between(r, inMin + 25, en - 10) : en + between(r, 0, 12)
      } else {
        const span = en - st - 40
        const x = r()
        inMin = st + Math.floor(span * (x < 0.5 ? x * 0.9 : 0.45 + (x - 0.5) * 1.1)) - 10
        outMin = Math.min(en + 10, inMin + between(r, 35, 170))
      }
      visits.push({ personId: p.id, sessionId: id, inMin, outMin, method: p.role === 'Visitor' ? 'Event ticket' : methodFor(r, roomId, 'Event'), status: 'Checked in' })
    })
  })

  // AV control room: technicians on duty on teaching days and for events in the hall.
  if (roomId === 'sp-ca-av' && !note?.startsWith('No timetable')) {
    const hall = EVENTS.filter((e) => e.room === 'sp-ca' && e.date === iso)
    if ((wd >= 1 && wd <= 5 && !HOLIDAYS[iso] && iso >= '2026-08-31') || hall.length) {
      note = undefined
      const r = rngOf(hash(key))
      const start = hall.length ? Math.min(...hall.map((h) => toMin(h.start))) - 60 : toMin('08:00')
      const end = hall.length ? Math.max(...hall.map((h) => toMin(h.end))) + 45 : toMin('17:00')
      sessions.push({ id: 'DUTY', start: fmtMin(start), end: fmtMin(end), code: 'Duty', title: hall.length ? `AV support: ${hall[0].title}` : 'AV control room shift', kind: 'Duty', host: 'T1', expected: hall.length ? 3 : 2, state: 'Ended' })
      ;(hall.length ? ['T1', 'T2', 'T3'] : ['T1', 'T2']).forEach((pid) => visits.push({ personId: pid, sessionId: 'DUTY', inMin: start + between(r, -5, 10), outMin: end + between(r, -10, 5), method: 'Card tap', status: 'On duty' }))
    }
  }

  sessions.sort((a, b) => toMin(a.start) - toMin(b.start))
  visits.sort((a, b) => a.inMin - b.inMin)
  const rec = { sessions, visits, note }
  fullCache.set(key, rec)
  return rec
}

/** A room's attendance for a date. For today, only check-ins up to `nowMin` are included. */
export function dayRecord(roomId: string, iso: string, nowMin: number): DayRecord {
  const full = buildDay(roomId, iso)
  if (iso !== ATT_TODAY) return full
  return {
    note: full.note,
    sessions: full.sessions.map((s) => ({ ...s, state: toMin(s.start) > nowMin ? 'Upcoming' : toMin(s.end) > nowMin ? 'Live' : 'Ended' })),
    visits: full.visits.filter((v) => v.inMin <= nowMin).map((v) => (v.outMin !== null && v.outMin > nowMin ? { ...v, outMin: null } : v)),
  }
}

/** People in the room right now (today) or at a minute of a past day. */
export function headcountAt(rec: DayRecord, minute: number) {
  return rec.visits.filter((v) => v.inMin <= minute && (v.outMin === null || v.outMin > minute)).length
}

export const liveHeadcount = (roomId: string, nowMin: number) => headcountAt(dayRecord(roomId, ATT_TODAY, nowMin), nowMin)

/** Highest headcount in the day, checked every 5 minutes. */
export function peakOf(rec: DayRecord, upTo = 24 * 60) {
  let best = 0
  let at = 0
  for (let m = 6 * 60; m <= Math.min(upTo, 23 * 60); m += 5) {
    const c = headcountAt(rec, m)
    if (c > best) {
      best = c
      at = m
    }
  }
  return { count: best, at }
}

export const uniquePeople = (rec: DayRecord) => new Set(rec.visits.map((v) => v.personId)).size

/** Capacity bands used for alerts: normal, busy (80% or more), near capacity (90% or more). */
export function capBand(count: number, capacity: number): { pct: number; tone: 'green' | 'amber' | 'red'; label: string } {
  const pct = capacity ? Math.round((count / capacity) * 100) : 0
  if (pct >= 90) return { pct, tone: 'red', label: pct >= 100 ? 'Over capacity' : 'Near capacity' }
  if (pct >= 80) return { pct, tone: 'amber', label: 'Busy' }
  return { pct, tone: 'green', label: count ? 'Normal' : 'Empty' }
}

/** Every visit by one person to one room over the 60 days (today up to now). */
export function personHistory(roomId: string, personId: string, nowMin: number) {
  return attendanceDates()
    .flatMap((iso) => {
      const rec = dayRecord(roomId, iso, nowMin)
      return rec.visits.filter((v) => v.personId === personId).map((v) => ({ iso, visit: v, session: rec.sessions.find((s) => s.id === v.sessionId)! }))
    })
    .reverse()
}

/** How many sessions of the person's classes in this room were held in the 60 days, to show "attended x of y". */
export function sessionsHeldFor(roomId: string, codes: string[], nowMin: number) {
  return attendanceDates().reduce((n, iso) => n + dayRecord(roomId, iso, nowMin).sessions.filter((s) => codes.includes(s.code) && s.state !== 'Upcoming').length, 0)
}
