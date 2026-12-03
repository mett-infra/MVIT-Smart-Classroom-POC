import type { Mode } from '../../data/types'

/* Sample campus-wide sessions running "now" (10:12, Wed 21 Oct 2026). Fictional data. */
export interface CampusSession {
  id: string
  code: string
  title: string
  faculty: string
  lecturer: string
  room: string
  mode: Mode
  started: string
  attendees: number
  enrolled: number
  health: 'Good' | 'Degraded'
  recording: boolean
  link?: string
}

export const campusSessions: CampusSession[] = [
  { id: 'cs1', code: '22CS52', title: 'Operating Systems, Lecture 14: Deadlocks', faculty: 'CSE', lecturer: 'Dr. Arjun Hegde', room: 'Room 201, CSE Block', mode: 'Hybrid', started: '10:00', attendees: 112, enrolled: 128, health: 'Good', recording: true, link: '/lecturer/live/s-cs52-14' },
  { id: 'cs2', code: '22MA11', title: 'Engineering Mathematics I', faculty: 'Mathematics', lecturer: 'Dr. Ramesh Babu', room: 'ECE Hall E-101', mode: 'Hybrid', started: '10:00', attendees: 188, enrolled: 214, health: 'Good', recording: true },
  { id: 'cs3', code: '22ME53', title: 'Thermodynamics tutorial', faculty: 'Mechanical', lecturer: 'Dr. Suresh Kamath', room: 'Seminar Hall E-112', mode: 'Hybrid', started: '10:00', attendees: 25, enrolled: 40, health: 'Degraded', recording: true },
  { id: 'cs4', code: '22MBA32', title: 'Digital Marketing Analytics', faculty: 'MBA', lecturer: 'Dr. Rekha Srinivasan', room: 'MBA Smart Room B-204', mode: 'Hybrid', started: '10:00', attendees: 42, enrolled: 48, health: 'Good', recording: true },
  { id: 'cs5', code: '22MBA13', title: 'Financial Accounting', faculty: 'MBA', lecturer: 'Dr. Sanjay Agarwal', room: 'Online', mode: 'Online', started: '10:00', attendees: 104, enrolled: 120, health: 'Good', recording: true },
  { id: 'cs6', code: '22CV52', title: 'Concrete Technology', faculty: 'Civil', lecturer: 'Prof. Mahesh Patil', room: 'Civil Seminar Hall', mode: 'Hybrid', started: '10:00', attendees: 108, enrolled: 124, health: 'Good', recording: true },
  { id: 'cs7', code: '22MA31', title: 'Discrete Mathematical Structures', faculty: 'ISE', lecturer: 'Dr. Lakshmi Prasanna', room: 'Online', mode: 'Online', started: '10:00', attendees: 112, enrolled: 128, health: 'Good', recording: false },
  { id: 'cs8', code: '22EC43', title: 'Analog Circuits lab briefing', faculty: 'ECE', lecturer: 'Dr. Kavitha Raman', room: 'ECE Lab 2', mode: 'In person', started: '10:00', attendees: 31, enrolled: 32, health: 'Good', recording: false },
  { id: 'cs9', code: '22HS13', title: 'Technical English tutorial', faculty: 'Humanities', lecturer: 'Dr. Fathima Begum', room: 'Humanities Room H-3', mode: 'In person', started: '10:00', attendees: 58, enrolled: 64, health: 'Good', recording: false },
  { id: 'cs10', code: '22IS53', title: 'Computer Networks', faculty: 'ISE', lecturer: 'Prof. Manjunath Gowda', room: 'Online', mode: 'Online', started: '10:00', attendees: 98, enrolled: 128, health: 'Degraded', recording: true },
  { id: 'cs11', code: '22AI53', title: 'Machine Learning project review', faculty: 'AI & ML', lecturer: 'Dr. Meera Krishnan', room: 'Smart Room A-1', mode: 'Hybrid', started: '10:00', attendees: 54, enrolled: 62, health: 'Good', recording: true },
  { id: 'cs12', code: '22EE52', title: 'Power Electronics', faculty: 'EEE', lecturer: 'Dr. Anil Kumar Joshi', room: 'Online', mode: 'Online', started: '10:00', attendees: 52, enrolled: 60, health: 'Good', recording: true },
  { id: 'cs13', code: '22CS33', title: 'Data Structures and Applications', faculty: 'CSE', lecturer: 'Dr. Vikram Shetty', room: 'Room 301, CSE Block', mode: 'Hybrid', started: '10:00', attendees: 118, enrolled: 128, health: 'Good', recording: true },
  { id: 'cs14', code: '22EC54', title: 'Control Systems', faculty: 'ECE', lecturer: 'Dr. Prakash Hiremath', room: 'Online', mode: 'Online', started: '10:00', attendees: 56, enrolled: 64, health: 'Good', recording: true },
]
