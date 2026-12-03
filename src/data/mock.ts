import type {
  Announcement,
  Assignment,
  Course,
  Faculty,
  Lecturer,
  LiveSession,
  Material,
  Module,
  Notification,
  Persona,
  Recording,
  Role,
  Room,
  StudentRow,
  Ticket,
} from './types'

/*
  All data in this file is fictional sample data for a proof of concept.
  Names, IDs and figures do not represent real people or measured performance.
*/

// Fixed demo clock so the story is consistent in every demo.
export const DEMO_NOW = new Date(2026, 9, 21, 10, 12) // Wed 21 Oct 2026, 10:12
export const DEMO_DAY = 3 // Wednesday
export const SEMESTER = 'Odd semester 2026–27'
export const TEACHING_WEEK = 7

export const personas: Record<Role, Persona> = {
  student: {
    role: 'student',
    name: 'Ananya Rao',
    short: 'Ananya',
    initials: 'AR',
    title: 'B.E. Computer Science & Engineering, 5th semester, Section A',
    unit: 'Department of Computer Science & Engineering',
    id: 'AR24CS012',
    email: 'ananya.rao@student.college.example.in',
    color: '#2f55d4',
  },
  lecturer: {
    role: 'lecturer',
    name: 'Dr. Arjun Hegde',
    short: 'Dr. Arjun',
    initials: 'AH',
    title: 'Associate Professor, Department of Computer Science & Engineering',
    unit: 'Department of Computer Science & Engineering',
    id: 'FAC-CSE-1048',
    email: 'arjun.hegde@college.example.in',
    color: '#0e8a7e',
  },
  management: {
    role: 'management',
    name: 'Dr. Lakshmi Narayan',
    short: 'Dr. Lakshmi',
    initials: 'LN',
    title: 'Principal',
    unit: 'Principal’s Office',
    id: 'FAC-ADM-0001',
    email: 'lakshmi.narayan@college.example.in',
    color: '#6b3fa0',
  },
}

export const lecturers: Lecturer[] = [
  { id: 'L1', name: 'Dr. Arjun Hegde', title: 'Associate Professor', department: 'Computer Science & Engineering', courses: 3, rating: 4.6, color: '#0e8a7e' },
  { id: 'L2', name: 'Dr. Shruthi Nair', title: 'Associate Professor', department: 'Computer Science & Engineering', courses: 2, rating: 4.7, color: '#7a4bc2' },
  { id: 'L3', name: 'Prof. Manjunath Gowda', title: 'Professor and HOD', department: 'Information Science & Engineering', courses: 2, rating: 4.4, color: '#c0601f' },
  { id: 'L4', name: 'Dr. Fathima Begum', title: 'Assistant Professor', department: 'Humanities', courses: 4, rating: 4.2, color: '#2f7d32' },
  { id: 'L5', name: 'Dr. Vikram Shetty', title: 'Associate Professor', department: 'Computer Science & Engineering', courses: 2, rating: 4.5, color: '#b2365f' },
  { id: 'L6', name: 'Dr. Priya Menon', title: 'Assistant Professor', department: 'Computer Science & Engineering', courses: 3, rating: 4.8, color: '#1f6fb2' },
]

export const lecturerName = (id: string) => lecturers.find((l) => l.id === id)?.name ?? 'Lecturer'

// ---------- Modules ----------
let mid = 0
function buildModules(topics: string[], doneUntil: number): Module[] {
  return topics.map((topic, i) => {
    const week = i + 1
    const items: Material[] = [
      { id: `m${++mid}`, type: 'slides', title: `Lecture ${week}: ${topic}`, meta: `${18 + ((i * 7) % 14)} slides`, done: week < doneUntil },
      { id: `m${++mid}`, type: 'video', title: `Recording: ${topic}`, meta: `${38 + ((i * 11) % 20)} min, captions EN/HI`, done: week < doneUntil },
      { id: `m${++mid}`, type: i % 2 === 0 ? 'quiz' : 'pdf', title: i % 2 === 0 ? `Quick check: ${topic}` : `Reading: ${topic} notes`, meta: i % 2 === 0 ? '10 questions, 15 min' : `PDF, ${(1.2 + i * 0.3).toFixed(1)} MB`, done: week < doneUntil - 1 },
    ]
    if (i % 3 === 1) items.push({ id: `m${++mid}`, type: 'lab', title: `Lab sheet ${Math.ceil(week / 3)}`, meta: 'Hands-on exercise', done: week < doneUntil - 1 })
    return { id: `mod${mid}`, week, title: topic, items }
  })
}

export const courses: Course[] = [
  {
    id: 'cs52',
    code: '22CS52',
    title: 'Operating Systems',
    faculty: 'Department of Computer Science & Engineering',
    department: 'Computer Science & Engineering',
    lecturerId: 'L1',
    credits: 4,
    color: '#2f55d4',
    enrolled: 128,
    description: 'Process management, concurrency, scheduling, deadlocks, memory and storage management in modern operating systems.',
    schedule: [
      { day: 1, start: '10:00', end: '11:00', room: 'Room 201, CSE Block', kind: 'Lecture', mode: 'Hybrid' },
      { day: 3, start: '10:00', end: '11:00', room: 'Room 201, CSE Block', kind: 'Lecture', mode: 'Hybrid' },
      { day: 4, start: '14:00', end: '16:00', room: 'CSE Lab 2, CSE Block', kind: 'Lab', mode: 'In person' },
    ],
    modules: buildModules(['Introduction to operating systems', 'Processes', 'Threads and concurrency', 'CPU scheduling', 'Synchronisation tools', 'Classic synchronisation problems', 'Deadlocks', 'Main memory', 'Virtual memory'], 7),
    progress: 68,
    attendance: 88,
    engagement: 81,
    avgGrade: 71,
  },
  {
    id: 'cs53',
    code: '22CS53',
    title: 'Design and Analysis of Algorithms',
    faculty: 'Department of Computer Science & Engineering',
    department: 'Computer Science & Engineering',
    lecturerId: 'L2',
    credits: 4,
    color: '#7a4bc2',
    enrolled: 128,
    description: 'Asymptotic analysis, divide and conquer, greedy methods, dynamic programming and graph algorithms.',
    schedule: [
      { day: 1, start: '08:00', end: '09:00', room: 'Room 101, CSE Block', kind: 'Lecture', mode: 'In person' },
      { day: 3, start: '08:00', end: '09:00', room: 'Room 101, CSE Block', kind: 'Lecture', mode: 'In person' },
      { day: 5, start: '09:00', end: '10:00', room: 'Tutorial Room 3, CSE Block', kind: 'Tutorial', mode: 'In person' },
    ],
    modules: buildModules(['Analysing algorithms', 'Divide and conquer', 'Sorting in linear time', 'Greedy algorithms', 'Dynamic programming I', 'Dynamic programming II', 'Graph search', 'Shortest paths'], 7),
    progress: 74,
    attendance: 91,
    engagement: 77,
    avgGrade: 68,
  },
  {
    id: 'cs54',
    code: '22CS54',
    title: 'Introduction to Data Science',
    faculty: 'Department of Computer Science & Engineering',
    department: 'Information Science & Engineering',
    lecturerId: 'L3',
    credits: 3,
    color: '#c0601f',
    enrolled: 64,
    description: 'Data wrangling, exploratory analysis, visualisation and an introduction to machine learning with Python.',
    schedule: [
      { day: 2, start: '11:00', end: '12:00', room: 'Room 301, CSE Block', kind: 'Lecture', mode: 'Hybrid' },
      { day: 3, start: '14:00', end: '16:00', room: 'CSE Lab 3, CSE Block', kind: 'Lab', mode: 'In person' },
    ],
    modules: buildModules(['What is data science', 'Python for data', 'Data wrangling with pandas', 'Exploratory data analysis', 'Visualisation', 'Statistics refresher', 'Regression', 'Classification'], 6),
    progress: 59,
    attendance: 84,
    engagement: 86,
    avgGrade: 74,
  },
  {
    id: 'cs55',
    code: '22CS55',
    title: 'Software Project Management',
    faculty: 'Department of Computer Science & Engineering',
    department: 'Computer Science & Engineering',
    lecturerId: 'L1',
    credits: 3,
    color: '#0e8a7e',
    enrolled: 128,
    description: 'Planning, estimating, scheduling and controlling software projects, with agile and traditional approaches.',
    schedule: [
      { day: 2, start: '09:00', end: '10:00', room: 'Online', kind: 'Lecture', mode: 'Online' },
      { day: 3, start: '16:00', end: '17:00', room: 'Online', kind: 'Tutorial', mode: 'Online' },
    ],
    modules: buildModules(['Project management fundamentals', 'Project initiation', 'Scope and WBS', 'Estimation', 'Scheduling', 'Risk management', 'Agile delivery'], 6),
    progress: 63,
    attendance: 79,
    engagement: 72,
    avgGrade: 70,
  },
  {
    id: 'cip51',
    code: '22CIP51',
    title: 'Constitution of India and Professional Ethics',
    faculty: 'Department of Humanities',
    department: 'Humanities',
    lecturerId: 'L4',
    credits: 2,
    color: '#2f7d32',
    enrolled: 252,
    description: 'The Constitution of India, fundamental rights and duties, and professional ethics for engineers, delivered online.',
    schedule: [{ day: 4, start: '16:00', end: '17:00', room: 'Online', kind: 'Lecture', mode: 'Online' }],
    modules: buildModules(['Making of the Constitution', 'Fundamental rights', 'Directive principles and duties', 'Union and state governments', 'Professional ethics', 'Cyber law basics'], 6),
    progress: 81,
    attendance: 93,
    engagement: 69,
    avgGrade: 77,
  },
  {
    id: 'cs56',
    code: '22CS56',
    title: 'Cloud Computing',
    faculty: 'Department of Computer Science & Engineering',
    department: 'Computer Science & Engineering',
    lecturerId: 'L1',
    credits: 3,
    color: '#1f6fb2',
    enrolled: 66,
    description: 'Cloud service models, virtualisation, containers, serverless and designing for scale and resilience.',
    schedule: [
      { day: 1, start: '15:00', end: '16:00', room: 'Tutorial Room 2, CSE Block', kind: 'Tutorial', mode: 'In person' },
      { day: 3, start: '12:00', end: '13:00', room: 'Room 301, CSE Block', kind: 'Lecture', mode: 'Hybrid' },
    ],
    modules: buildModules(['Cloud fundamentals', 'Virtualisation', 'Containers', 'Orchestration', 'Serverless', 'Cloud storage', 'Cloud security'], 7),
    progress: 0,
    attendance: 86,
    engagement: 83,
    avgGrade: 73,
  },
]

export const studentCourseIds = ['cs52', 'cs53', 'cs54', 'cs55', 'cip51']
export const lecturerCourseIds = ['cs52', 'cs55', 'cs56']
export const courseById = (id: string) => courses.find((c) => c.id === id)

// ---------- Live sessions today ----------
export const sessions: LiveSession[] = [
  { id: 's-cs53-13', courseId: 'cs53', title: 'Dynamic programming II', lectureNo: 13, start: '08:00', end: '09:00', room: 'Room 101, CSE Block', mode: 'In person', status: 'ended', attendees: 119 },
  { id: 's-cs52-14', courseId: 'cs52', title: 'Deadlocks: detection and avoidance', lectureNo: 14, start: '10:00', end: '11:00', room: 'Room 201, CSE Block', mode: 'Hybrid', status: 'live', attendees: 112 },
  { id: 's-cs56-12', courseId: 'cs56', title: 'Containers in production', lectureNo: 12, start: '12:00', end: '13:00', room: 'Room 301, CSE Block', mode: 'Hybrid', status: 'upcoming', attendees: 0 },
  { id: 's-cs54-l6', courseId: 'cs54', title: 'Lab 6: Regression with scikit-learn', lectureNo: 6, start: '14:00', end: '16:00', room: 'CSE Lab 3, CSE Block', mode: 'In person', status: 'upcoming', attendees: 0 },
  { id: 's-cs55-t6', courseId: 'cs55', title: 'Tutorial 6: Risk registers', lectureNo: 6, start: '16:00', end: '17:00', room: 'Online', mode: 'Online', status: 'upcoming', attendees: 0 },
]

export const liveSessionId = 's-cs52-14'

export const recordings: Recording[] = [
  { id: 'r1', courseId: 'cs52', title: 'Lecture 13: Deadlock characterisation', date: '2026-10-19', duration: '52 min', views: 118, captions: true },
  { id: 'r2', courseId: 'cs52', title: 'Lecture 12: Classic synchronisation problems', date: '2026-10-14', duration: '57 min', views: 131, captions: true },
  { id: 'r3', courseId: 'cs53', title: 'Lecture 12: Dynamic programming I', date: '2026-10-19', duration: '49 min', views: 102, captions: true },
  { id: 'r4', courseId: 'cs54', title: 'Lecture 6: Statistics refresher', date: '2026-10-13', duration: '44 min', views: 87, captions: false },
  { id: 'r5', courseId: 'cs55', title: 'Lecture 6: Risk management', date: '2026-10-13', duration: '55 min', views: 64, captions: true },
  { id: 'r6', courseId: 'cs52', title: 'Lecture 11: Synchronisation tools', date: '2026-10-12', duration: '54 min', views: 136, captions: true },
]

// ---------- Assignments ----------
export const assignments: Assignment[] = [
  { id: 'a1', courseId: 'cs52', title: 'Assignment 2: Banker’s algorithm simulator', kind: 'Assignment', due: '2026-10-24T23:59', weight: 15, status: 'Draft', submitted: 54, graded: 0, brief: 'Implement the Banker’s algorithm in C or Python. Your program should read the allocation, max and available matrices, report whether the system is in a safe state and print a safe sequence.' },
  { id: 'a2', courseId: 'cs53', title: 'Problem set 4: Dynamic programming', kind: 'Assignment', due: '2026-10-23T17:00', weight: 10, status: 'Not started', submitted: 71, graded: 0, brief: 'Solve five dynamic programming problems. For each problem, give the recurrence, the table you fill and its time complexity.' },
  { id: 'a3', courseId: 'cs54', title: 'Lab report 5: Exploratory analysis of Bengaluru air quality data', kind: 'Lab report', due: '2026-10-22T23:59', weight: 5, status: 'Submitted', submitted: 58, graded: 12, brief: 'Explore the sample air quality dataset. Submit a notebook with at least four visualisations and a short written interpretation.' },
  { id: 'a4', courseId: 'cs55', title: 'Group project: Project charter', kind: 'Project', due: '2026-10-30T23:59', weight: 20, status: 'Not started', submitted: 9, graded: 0, brief: 'With your group, write a project charter for your chosen campus improvement project: objectives, scope, stakeholders, milestones and risks.' },
  { id: 'a5', courseId: 'cs52', title: 'Quiz 3: CPU scheduling', kind: 'Quiz', due: '2026-10-10T23:59', weight: 5, status: 'Graded', score: 86, feedback: 'Strong answers on round robin. Review the SJF preemption example.', submitted: 124, graded: 124, brief: 'Online quiz, 20 minutes.' },
  { id: 'a6', courseId: 'cs53', title: 'Problem set 3: Greedy algorithms', kind: 'Assignment', due: '2026-10-09T17:00', weight: 10, status: 'Graded', score: 78, feedback: 'Correct proofs for Q1 and Q3. Q4 exchange argument is incomplete.', submitted: 121, graded: 121, brief: 'Four greedy algorithm problems with proofs of correctness.' },
  { id: 'a7', courseId: 'cip51', title: 'Case study 2: Fundamental rights', kind: 'Assignment', due: '2026-10-16T23:59', weight: 15, status: 'Graded', score: 81, feedback: 'Clear answers and good use of case examples.', submitted: 241, graded: 241, brief: '1,000-word case study on a fundamental rights judgement.' },
  { id: 'a8', courseId: 'cs54', title: 'Quiz 2: pandas basics', kind: 'Quiz', due: '2026-10-06T23:59', weight: 5, status: 'Graded', score: 92, feedback: 'Excellent.', submitted: 61, graded: 61, brief: 'Online quiz, 15 minutes.' },
  { id: 'a9', courseId: 'cs56', title: 'Lab 4: Deploy a container to a managed service', kind: 'Lab report', due: '2026-10-25T23:59', weight: 10, status: 'Not started', submitted: 31, graded: 0, brief: 'Containerise the sample app and deploy it. Submit the URL and a short report.' },
  { id: 'a10', courseId: 'cs55', title: 'Quiz 2: Estimation techniques', kind: 'Quiz', due: '2026-10-13T23:59', weight: 5, status: 'Graded', score: 74, feedback: 'Review three-point estimation.', submitted: 119, graded: 119, brief: 'Online quiz, 20 minutes.' },
]

// ---------- Announcements ----------
export const announcements: Announcement[] = [
  { id: 'an1', title: 'Holidays: Valmiki Jayanti (26 Oct) and Kannada Rajyotsava (1 Nov)', body: 'The college is closed on Monday 26 October for Valmiki Jayanti. Kannada Rajyotsava falls on Sunday 1 November; the flag hoisting is at 8:30 am on the main ground. Online resources and the library remain available.', from: 'Principal’s Office', audience: 'All students and staff', date: '2026-10-19', pinned: true },
  { id: 'an2', title: 'Lab 6 moved to CSE Lab 3', body: 'This week’s 22CS54 lab will be held in CSE Lab 3 because of maintenance in CSE Lab 1.', from: 'Prof. Manjunath Gowda', audience: '22CS54 students', date: '2026-10-19', courseId: 'cs54' },
  { id: 'an3', title: 'Assignment 2 clarification', body: 'You may use either C or Python. Please include a README explaining how to run your simulator.', from: 'Dr. Arjun Hegde', audience: '22CS52 students', date: '2026-10-19', courseId: 'cs52' },
  { id: 'an4', title: 'Internal assessment 2 timetable published', body: 'IA-2 runs from 2 to 6 November. The timetable is on the notice board and in the downloads section.', from: 'Office of the Controller of Examinations', audience: 'All students', date: '2026-10-17' },
]

// ---------- Class roster ----------
const firstNames = [
  'Ananya Rao', 'Rohan Kulkarni', 'Sneha Patil', 'Aditya Sharma', 'Divya Reddy', 'Karthik Iyer', 'Meghana Gowda', 'Rahul Verma', 'Pooja Bhat', 'Siddharth Joshi', 'Nikhil Shetty', 'Kavya Nair', 'Varun Prasad', 'Ishita Gupta', 'Pranav Desai', 'Tejaswini Murthy', 'Abhishek Naik', 'Harini Krishnan', 'Mohammed Faizan', 'Swathi Kamath', 'Arvind Pillai', 'Nandini Jain', 'Sai Teja Reddy', 'Chaitra Hiremath', 'Akash Yadav', 'Deepika Bose', 'Manoj Kumar', 'Shreya Mishra',
]
const palette = ['#2f55d4', '#0e8a7e', '#7a4bc2', '#c0601f', '#b2365f', '#2f7d32', '#1f6fb2', '#8a5a00']

export const roster: StudentRow[] = firstNames.map((name, i) => {
  const seed = (i * 37 + 11) % 100
  const attendance = i === 0 ? 92 : Math.max(48, Math.min(100, 70 + ((seed * 7) % 31) - (i % 9 === 4 ? 26 : 0)))
  const quizAvg = i === 0 ? 86 : Math.max(38, Math.min(98, 58 + ((seed * 3) % 40) - (i % 9 === 4 ? 18 : 0)))
  const assignmentAvg = i === 0 ? 80 : Math.max(40, Math.min(97, 60 + ((seed * 5) % 36) - (i % 7 === 3 ? 20 : 0)))
  const score = attendance * 0.4 + quizAvg * 0.3 + assignmentAvg * 0.3
  const risk = score < 64 ? 'High' : score < 74 ? 'Medium' : 'Low'
  return {
    id: `st${i + 1}`,
    name,
    matric: `AR24CS${String(12 + i * 3).padStart(3, '0')}`,
    programme: i % 4 === 3 ? 'B.E. CSE, 5th sem, Section B' : 'B.E. CSE, 5th sem, Section A',
    attendance,
    quizAvg,
    assignmentAvg,
    lastActive: ['Today', 'Today', 'Yesterday', '2 days ago', 'Today', '5 days ago'][i % 6],
    risk,
    color: palette[i % palette.length],
  }
})

// ---------- Faculties (management) ----------
export const faculties: Faculty[] = [
  { id: 'f1', name: 'Department of Computer Science & Engineering', short: 'CSE', students: 1180, lecturers: 64, courses: 48, attendance: 88, completion: 71, liveNow: 6, utilisation: 84, satisfaction: 4.4 },
  { id: 'f2', name: 'Department of Information Science & Engineering', short: 'ISE', students: 720, lecturers: 38, courses: 40, attendance: 86, completion: 70, liveNow: 4, utilisation: 81, satisfaction: 4.3 },
  { id: 'f3', name: 'Department of Electronics & Communication Engineering', short: 'ECE', students: 860, lecturers: 46, courses: 44, attendance: 85, completion: 68, liveNow: 5, utilisation: 79, satisfaction: 4.2 },
  { id: 'f4', name: 'Department of AI & Machine Learning', short: 'AI & ML', students: 540, lecturers: 28, courses: 32, attendance: 90, completion: 74, liveNow: 3, utilisation: 77, satisfaction: 4.5 },
  { id: 'f5', name: 'Department of Mechanical Engineering', short: 'Mechanical', students: 610, lecturers: 36, courses: 42, attendance: 83, completion: 66, liveNow: 3, utilisation: 72, satisfaction: 4.1 },
  { id: 'f6', name: 'Department of Civil Engineering', short: 'Civil', students: 480, lecturers: 30, courses: 38, attendance: 81, completion: 64, liveNow: 2, utilisation: 68, satisfaction: 4.0 },
  { id: 'f7', name: 'Department of Electrical & Electronics Engineering', short: 'EEE', students: 420, lecturers: 26, courses: 36, attendance: 84, completion: 69, liveNow: 2, utilisation: 70, satisfaction: 4.2 },
  { id: 'f8', name: 'Department of Management Studies (MBA)', short: 'MBA', students: 360, lecturers: 22, courses: 30, attendance: 87, completion: 72, liveNow: 2, utilisation: 74, satisfaction: 4.4 },
]

export const weeklyTrend = [
  { week: 'W1', attendance: 93, engagement: 71, live: 142, recordings: 128 },
  { week: 'W2', attendance: 91, engagement: 74, live: 151, recordings: 137 },
  { week: 'W3', attendance: 89, engagement: 76, live: 156, recordings: 141 },
  { week: 'W4', attendance: 88, engagement: 75, live: 160, recordings: 148 },
  { week: 'W5', attendance: 86, engagement: 78, live: 158, recordings: 150 },
  { week: 'W6', attendance: 86, engagement: 79, live: 164, recordings: 155 },
  { week: 'W7', attendance: 85, engagement: 81, live: 168, recordings: 159 },
]

export const hourlyLoad = [
  { hour: '08', sessions: 14, users: 1650 },
  { hour: '09', sessions: 22, users: 2900 },
  { hour: '10', sessions: 27, users: 3600 },
  { hour: '11', sessions: 25, users: 3400 },
  { hour: '12', sessions: 21, users: 2800 },
  { hour: '13', sessions: 3, users: 900 },
  { hour: '14', sessions: 24, users: 3100 },
  { hour: '15', sessions: 20, users: 2600 },
  { hour: '16', sessions: 9, users: 1400 },
  { hour: '17', sessions: 2, users: 600 },
]

// ---------- Rooms & devices (from the first prototype, extended) ----------
export const rooms: Room[] = [
  { id: 'rm1', name: 'Room 201', building: 'CSE Block', capacity: 72, kind: 'Lecture hall', status: 'In session', current: '22CS52 Operating Systems', next: '12:00 22CS51', devices: 9, hybrid: true, occupancy: 78 },
  { id: 'rm2', name: 'Room 101', building: 'CSE Block', capacity: 72, kind: 'Lecture hall', status: 'Available', next: '11:00 22CS31', devices: 9, hybrid: true, occupancy: 0 },
  { id: 'rm3', name: 'CSE Lab 3', building: 'CSE Block', capacity: 36, kind: 'Lab', status: 'Available', next: '14:00 22CS54 Lab', devices: 40, hybrid: false, occupancy: 0 },
  { id: 'rm4', name: 'CSE Lab 1', building: 'CSE Block', capacity: 36, kind: 'Lab', status: 'Offline', next: 'Maintenance until Fri', devices: 40, hybrid: false, occupancy: 0 },
  { id: 'rm5', name: 'MBA Smart Room B-204', building: 'MBA Block', capacity: 60, kind: 'Smart room', status: 'In session', current: 'Digital Marketing Analytics', next: '14:00', devices: 7, hybrid: true, occupancy: 88 },
  { id: 'rm6', name: 'Seminar Hall E-112', building: 'ECE Block', capacity: 60, kind: 'Seminar room', status: 'Issue reported', current: 'Thermodynamics tutorial', next: '12:00', devices: 6, hybrid: true, occupancy: 62 },
  { id: 'rm7', name: 'Lecture Hall C-1', building: 'Civil Block', capacity: 120, kind: 'Lecture hall', status: 'Available', next: '12:00 Structural Analysis', devices: 11, hybrid: true, occupancy: 0 },
  { id: 'rm8', name: 'Humanities Room H-3', building: 'Main Block', capacity: 60, kind: 'Seminar room', status: 'In session', current: 'Technical English tutorial', next: '12:00', devices: 4, hybrid: false, occupancy: 91 },
  { id: 'rm9', name: 'Smart Room A-1', building: 'AI & ML Block', capacity: 60, kind: 'Smart room', status: 'In session', current: 'Machine Learning project review', next: '15:00', devices: 8, hybrid: true, occupancy: 70 },
  { id: 'rm10', name: 'Civil Seminar Hall', building: 'Civil Block', capacity: 150, kind: 'Lecture hall', status: 'In session', current: 'Concrete Technology', next: '14:00', devices: 12, hybrid: true, occupancy: 83 },
]

export const tickets: Ticket[] = [
  { id: 'SC-1042', room: 'Seminar Hall E-112', device: 'Ceiling microphone not picking up audio', priority: 'High', status: 'Open', reported: '10:14 today', assignee: 'Unassigned' },
  { id: 'SC-1041', room: 'Room 101, CSE Block', device: 'Wireless display adapter drops connection', priority: 'Medium', status: 'Assigned', reported: '09:02 today', assignee: 'Ravi (IT)' },
  { id: 'SC-1038', room: 'MBA Smart Room B-204', device: 'Room controller loses network', priority: 'Medium', status: 'Open', reported: 'Yesterday', assignee: 'Unassigned' },
  { id: 'SC-1035', room: 'Lecture Hall C-1', device: 'Display firmware update', priority: 'Low', status: 'Scheduled', reported: '19 Oct', assignee: 'Sunitha (IT)' },
  { id: 'SC-1031', room: 'CSE Lab 1, CSE Block', device: '12 workstations need reimaging', priority: 'High', status: 'Assigned', reported: '18 Oct', assignee: 'Naveen (IT)' },
  { id: 'SC-1027', room: 'Civil Seminar Hall', device: 'Tracking camera preset drift', priority: 'Low', status: 'Resolved', reported: '16 Oct', assignee: 'Ravi (IT)' },
]

// ---------- Notifications ----------
export const notificationsByRole: Record<Role, Notification[]> = {
  student: [
    { id: 'n1', title: '22CS52 is live now', body: 'Dr. Arjun started Lecture 14: Deadlocks.', time: '10:00', unread: true },
    { id: 'n2', title: 'Lab report 5 received', body: 'Your 22CS54 submission was received at 21:47.', time: 'Yesterday', unread: true },
    { id: 'n3', title: 'Quiz 3 graded', body: 'You scored 86% in 22CS52 Quiz 3.', time: '11 Oct', unread: false },
  ],
  lecturer: [
    { id: 'n4', title: '54 submissions for Assignment 2', body: '22CS52, due Saturday 23:59.', time: '09:40', unread: true },
    { id: 'n5', title: '4 students flagged at risk', body: 'Attendance below 70% in 22CS52.', time: 'Yesterday', unread: true },
    { id: 'n6', title: 'Room Room 201 ready', body: 'Display, microphones and camera checked.', time: '09:50', unread: false },
  ],
  management: [
    { id: 'n7', title: 'High priority ticket SC-1042', body: 'Seminar Hall E-112 microphone issue.', time: '10:14', unread: true },
    { id: 'n8', title: 'Weekly report ready', body: 'Week 6 summary is available.', time: 'Mon', unread: true },
    { id: 'n9', title: 'Civil department attendance dipped', body: 'Down 3 points compared with last week.', time: 'Mon', unread: false },
  ],
}

// ---------- Live class script ----------
export const liveChatScript = [
  { from: 'Sneha Patil', text: 'Is the safe state check the same as in the slides from Monday?' },
  { from: 'Rohan Kulkarni', text: 'Sir, can you go back one slide please?' },
  { from: 'Divya Reddy', text: 'So circular wait alone is not enough for a deadlock?' },
  { from: 'Karthik Iyer', text: 'Joining from the hostel today, audio is clear 👍' },
  { from: 'Kavya Nair', text: 'Will this come for IA-2?' },
  { from: 'Rahul Verma', text: 'The resource allocation graph example makes sense now' },
  { from: 'Aditya Sharma', text: 'What happens if a process requests more than its max?' },
]

export const captionScript = [
  { en: 'A deadlock happens when every process in a set is waiting for an event that only another process in the set can cause.', hi: 'डेडलॉक तब होता है जब किसी समूह की हर प्रक्रिया ऐसी घटना का इंतज़ार करती है जिसे केवल उसी समूह की कोई दूसरी प्रक्रिया ही करा सकती है।' },
  { en: 'Four conditions must hold at the same time: mutual exclusion, hold and wait, no preemption, and circular wait.', hi: 'चार शर्तें एक साथ लागू होनी चाहिए: म्यूचुअल एक्सक्लूज़न, होल्ड एंड वेट, नो प्रीएम्प्शन और सर्कुलर वेट।' },
  { en: 'Avoidance means we only grant a request if the system stays in a safe state afterwards.', hi: 'अवॉइडेंस का मतलब है कि हम अनुरोध तभी स्वीकार करते हैं जब उसके बाद भी सिस्टम सुरक्षित स्थिति में रहे।' },
  { en: 'The Banker’s algorithm checks whether there is at least one safe sequence for all processes.', hi: 'बैंकर्स एल्गोरिदम जाँचता है कि सभी प्रक्रियाओं के लिए कम से कम एक सुरक्षित क्रम मौजूद है या नहीं।' },
  { en: 'Detection lets deadlocks happen, then finds them using a wait-for graph and recovers.', hi: 'डिटेक्शन में डेडलॉक होने दिया जाता है, फिर वेट-फ़ॉर ग्राफ़ से उसे खोजकर सिस्टम को ठीक किया जाता है।' },
]

export const transcript = [
  { t: '00:00', text: 'Good morning everyone, and welcome to those joining online from the hostel. Today we continue with deadlocks.' },
  { t: '03:20', text: 'A deadlock happens when every process in a set is waiting for an event that only another process in the set can cause.' },
  { t: '07:45', text: 'Four conditions must hold at the same time: mutual exclusion, hold and wait, no preemption, and circular wait.' },
  { t: '14:10', text: 'We can prevent deadlocks by making sure at least one of these conditions can never hold.' },
  { t: '21:30', text: 'Avoidance is different. We only grant a request if the system stays in a safe state afterwards.' },
  { t: '28:05', text: 'The Banker’s algorithm checks whether there is at least one safe sequence for all processes.' },
  { t: '39:40', text: 'Detection lets deadlocks happen, then finds them using a wait-for graph, and recovers by terminating or preempting processes.' },
  { t: '48:15', text: 'For Assignment 2 you will implement the safety algorithm and test it on the three scenarios provided. This topic is part of IA-2.' },
]

export const initialsOf = (name: string) =>
  name
    .replace(/(Prof\.|Dr\.|Mr\.|Mrs\.|Ms\.)\s*/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

export const colorFor = (name: string) => {
  let h = 0
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 997
  return palette[h % palette.length]
}

export const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
export const weekDates = ['19 Oct', '20 Oct', '21 Oct', '22 Oct', '23 Oct'] // Mon..Fri
