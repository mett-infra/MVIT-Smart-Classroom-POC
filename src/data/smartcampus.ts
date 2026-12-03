/*
  Smart campus sample data: campus setup (master rooms and sub rooms), device registry and pairing,
  automatically detected network incidents, and the audit log.
  Everything here is fictional sample data for the proof of concept. In production these records
  come from the university's timetable, network and security systems, and the IoT gateway.
*/

// ---------------- Campus hierarchy ----------------
export type SpaceType = 'Master room' | 'Lecture hall' | 'Auditorium' | 'Smart room' | 'Seminar room' | 'Lab' | 'Control room'
export type SubType = Exclude<SpaceType, 'Master room'>
export type SpaceState = 'Operational' | 'Setup incomplete' | 'Under maintenance' | 'Deactivated'

export interface Building {
  id: string
  name: string
  short: string
  floors: string[]
}

export interface Space {
  id: string
  kind: 'master' | 'sub'
  parentId: string | null
  code: string
  name: string
  buildingId: string
  floor: string
  type: SpaceType
  capacity: number
  state: SpaceState
  occupancySource: string | null
  camera: string | null
  doorId: string | null
  timetable: boolean
  voice: boolean
}

export const CAMPUS = 'Main campus, Bengaluru'

export const buildings: Building[] = [
  { id: 'b-fsktm', name: 'CSE Block', short: 'CSE Block', floors: ['Ground floor', 'Level 1', 'Level 2'] },
  { id: 'b-enga', name: 'ECE Block', short: 'ECE Block', floors: ['Level 1', 'Level 2'] },
  { id: 'b-engb', name: 'Mechanical Block', short: 'Mech Block', floors: ['Ground floor', 'Level 1'] },
  { id: 'b-fbe', name: 'MBA Block', short: 'MBA Block', floors: ['Level 2'] },
  { id: 'b-ca', name: 'Main Auditorium', short: 'Auditorium', floors: ['Ground floor'] },
]

const master = (id: string, code: string, name: string, buildingId: string, floor: string): Space => ({
  id, kind: 'master', parentId: null, code, name, buildingId, floor, type: 'Master room', capacity: 0, state: 'Operational', occupancySource: null, camera: null, doorId: null, timetable: true, voice: false,
})
const sub = (s: Omit<Space, 'kind'>): Space => ({ kind: 'sub', ...s })

export const seedSpaces: Space[] = [
  master('m-fs-dk', 'CSE-CR', 'CSE Classrooms', 'b-fsktm', 'Ground floor'),
  master('m-fs-lab', 'CSE-LAB', 'CSE Labs', 'b-fsktm', 'Ground floor'),
  master('m-fs-bk', 'CSE-TR', 'Tutorial Rooms', 'b-fsktm', 'Level 2'),
  master('m-ea', 'ECE-TR', 'ECE Teaching Rooms', 'b-enga', 'Level 1'),
  master('m-ea-lab', 'ECE-LAB', 'ECE Labs', 'b-enga', 'Level 2'),
  master('m-eb', 'MECH-TR', 'Mechanical Teaching Rooms', 'b-engb', 'Ground floor'),
  master('m-fbe', 'MBA-SR', 'MBA Smart Rooms', 'b-fbe', 'Level 2'),
  master('m-ca', 'CA', 'Main Auditorium', 'b-ca', 'Ground floor'),

  sub({ id: 'sp-r101', parentId: 'm-fs-dk', code: 'CSE-R101', name: 'Room 101', buildingId: 'b-fsktm', floor: 'Ground floor', type: 'Lecture hall', capacity: 180, state: 'Operational', occupancySource: 'People counter PC-CSE-01', camera: 'PTZ-CSE-R101', doorId: 'DR-CSE-R101', timetable: true, voice: true }),
  sub({ id: 'sp-r201', parentId: 'm-fs-dk', code: 'CSE-R201', name: 'Room 201', buildingId: 'b-fsktm', floor: 'Ground floor', type: 'Lecture hall', capacity: 160, state: 'Operational', occupancySource: 'People counter PC-CSE-02', camera: 'PTZ-CSE-R201', doorId: 'DR-CSE-R201', timetable: true, voice: true }),
  sub({ id: 'sp-r301', parentId: 'm-fs-dk', code: 'CSE-R301', name: 'Room 301', buildingId: 'b-fsktm', floor: 'Level 1', type: 'Lecture hall', capacity: 140, state: 'Operational', occupancySource: 'People counter PC-CSE-03', camera: 'PTZ-CSE-R301', doorId: 'DR-CSE-R301', timetable: true, voice: true }),
  sub({ id: 'sp-lab1', parentId: 'm-fs-lab', code: 'CSE-LAB1', name: 'CSE Lab 1', buildingId: 'b-fsktm', floor: 'Ground floor', type: 'Lab', capacity: 60, state: 'Under maintenance', occupancySource: 'Motion sensor MS-CSE-11', camera: null, doorId: 'DR-CSE-LAB1', timetable: true, voice: false }),
  sub({ id: 'sp-lab3', parentId: 'm-fs-lab', code: 'CSE-LAB3', name: 'CSE Lab 3', buildingId: 'b-fsktm', floor: 'Level 1', type: 'Lab', capacity: 60, state: 'Operational', occupancySource: 'Motion sensor MS-CSE-13', camera: null, doorId: 'DR-CSE-LAB3', timetable: true, voice: false }),
  sub({ id: 'sp-tr2', parentId: 'm-fs-bk', code: 'CSE-TR2', name: 'Tutorial Room 2', buildingId: 'b-fsktm', floor: 'Level 2', type: 'Seminar room', capacity: 40, state: 'Setup incomplete', occupancySource: null, camera: null, doorId: 'DR-CSE-TR2', timetable: true, voice: false }),
  sub({ id: 'sp-ea1', parentId: 'm-ea', code: 'ECE-E101', name: 'ECE Hall E-101', buildingId: 'b-enga', floor: 'Level 1', type: 'Lecture hall', capacity: 240, state: 'Operational', occupancySource: 'People counter PC-ECE-01', camera: 'PTZ-ECE-101', doorId: 'DR-ECE-101', timetable: true, voice: true }),
  sub({ id: 'sp-c12', parentId: 'm-ea', code: 'ECE-E112', name: 'Seminar Hall E-112', buildingId: 'b-enga', floor: 'Level 1', type: 'Seminar room', capacity: 40, state: 'Operational', occupancySource: 'Motion sensor MS-ECE-12', camera: 'PTZ-ECE-112', doorId: 'DR-ECE-112', timetable: true, voice: true }),
  sub({ id: 'sp-ea201', parentId: 'm-ea', code: 'ECE-E201', name: 'Smart Classroom E-201', buildingId: 'b-enga', floor: 'Level 2', type: 'Smart room', capacity: 48, state: 'Operational', occupancySource: 'People counter PC-ECE-21', camera: 'PTZ-ECE-201', doorId: 'DR-ECE-201', timetable: true, voice: true }),
  sub({ id: 'sp-ea210', parentId: 'm-ea-lab', code: 'ECE-E210', name: 'Electronics Lab E-210', buildingId: 'b-enga', floor: 'Level 2', type: 'Lab', capacity: 36, state: 'Operational', occupancySource: 'Motion sensor MS-ECE-30', camera: null, doorId: 'DR-ECE-210', timetable: true, voice: false }),
  sub({ id: 'sp-eaud', parentId: 'm-eb', code: 'MECH-M001', name: 'Mechanical Seminar Hall', buildingId: 'b-engb', floor: 'Ground floor', type: 'Auditorium', capacity: 420, state: 'Operational', occupancySource: 'People counter PC-MECH-01', camera: 'PTZ-MECH-001', doorId: 'DR-MECH-001', timetable: true, voice: true }),
  sub({ id: 'sp-eb110', parentId: 'm-eb', code: 'MECH-M110', name: 'Lecture Hall M-110', buildingId: 'b-engb', floor: 'Level 1', type: 'Lecture hall', capacity: 200, state: 'Operational', occupancySource: 'People counter PC-MECH-11', camera: 'PTZ-MECH-110', doorId: 'DR-MECH-110', timetable: true, voice: true }),
  sub({ id: 'sp-b204', parentId: 'm-fbe', code: 'MBA-B204', name: 'MBA Smart Room B-204', buildingId: 'b-fbe', floor: 'Level 2', type: 'Smart room', capacity: 48, state: 'Operational', occupancySource: 'People counter PC-MBA-04', camera: 'PTZ-MBA-204', doorId: 'DR-MBA-204', timetable: true, voice: true }),
  sub({ id: 'sp-ca', parentId: 'm-ca', code: 'CA-MAIN', name: 'Main hall', buildingId: 'b-ca', floor: 'Ground floor', type: 'Auditorium', capacity: 1200, state: 'Operational', occupancySource: 'People counter PC-CA-01 to 04', camera: 'PTZ-CA-01', doorId: 'DR-CA-MAIN', timetable: false, voice: true }),
  sub({ id: 'sp-ca-av', parentId: 'm-ca', code: 'CA-AV', name: 'AV control room', buildingId: 'b-ca', floor: 'Ground floor', type: 'Control room', capacity: 6, state: 'Setup incomplete', occupancySource: null, camera: null, doorId: 'DR-CA-AV', timetable: false, voice: false }),
]

// ---------------- Device registry ----------------
export type DeviceType = 'Interactive display' | 'Projector' | 'Lights' | 'Fan' | 'Air-conditioning' | 'PTZ camera' | 'People counter' | 'Motion sensor' | 'Door controller' | 'Ceiling microphone' | 'Room controller'
export type DeviceStatus = 'Online' | 'Offline' | 'Stale'

export interface Device {
  id: string
  name: string
  type: DeviceType
  spaceId: string
  model: string
  network: string
  pairing?: string
  status: DeviceStatus
  capabilities: string[]
  lastSeen: string
  maintenance: string
  autoOffEligible: boolean
}

export const IOT_NETWORK = 'Campus-IoT (VLAN 120)'

const modelOf: Record<DeviceType, string> = {
  'Interactive display': '86-inch interactive display',
  Projector: 'Laser projector 6000 lm',
  Lights: 'DALI lighting zone',
  Fan: 'Ceiling fan relay',
  'Air-conditioning': 'Split unit with IR bridge',
  'PTZ camera': 'Motion-tracking PTZ camera',
  'People counter': 'Overhead 3D people counter',
  'Motion sensor': 'PIR motion sensor',
  'Door controller': 'Access-control door controller',
  'Ceiling microphone': 'Beamforming ceiling mic',
  'Room controller': 'IoT room controller gateway',
}
export const capsOf: Record<DeviceType, string[]> = {
  'Interactive display': ['On / off'],
  Projector: ['On / off'],
  Lights: ['On / off', 'Dim by voice'],
  Fan: ['On / off'],
  'Air-conditioning': ['On / off'],
  'PTZ camera': ['On / off', 'Video feed'],
  'People counter': ['Live count'],
  'Motion sensor': ['Motion events'],
  'Door controller': ['Lock / unlock', 'Timer', 'Status feedback'],
  'Ceiling microphone': ['On / off'],
  'Room controller': ['All on / all off', 'Voice commands'],
}
export const AUTO_OFF_TYPES: DeviceType[] = ['Interactive display', 'Projector', 'Lights', 'Fan', 'Air-conditioning']
export const shortType = (t: DeviceType) => t.split(' ').map((w) => w[0]).join('').toUpperCase()

const friendly: Record<DeviceType, string> = {
  'Interactive display': 'front display',
  Projector: 'projector',
  Lights: 'lights',
  Fan: 'fans',
  'Air-conditioning': 'air-conditioning',
  'PTZ camera': 'tracking camera',
  'People counter': 'people counter',
  'Motion sensor': 'motion sensor',
  'Door controller': 'door',
  'Ceiling microphone': 'ceiling mic',
  'Room controller': 'room controller',
}
export const defaultDeviceName = (roomName: string, t: DeviceType) => `${roomName} ${friendly[t]}`

function devicesFor(sp: Space, i: number): Device[] {
  if (sp.kind === 'master' || sp.id === 'sp-ca-av' || sp.id === 'sp-tr2') return []
  const types: DeviceType[] = ['Room controller', 'Lights', 'Air-conditioning']
  if (sp.type !== 'Lab') types.push('Interactive display')
  if (sp.type === 'Lecture hall' || sp.type === 'Auditorium') types.push('Projector', 'Ceiling microphone')
  if (sp.type === 'Seminar room' || sp.type === 'Smart room') types.push('Fan', 'Ceiling microphone')
  if (sp.camera) types.push('PTZ camera')
  if (sp.occupancySource?.startsWith('People')) types.push('People counter')
  if (sp.occupancySource?.startsWith('Motion')) types.push('Motion sensor')
  if (sp.doorId) types.push('Door controller')
  return types.map((t, k) => {
    const offline = (sp.id === 'sp-c12' && t === 'Ceiling microphone') || (sp.id === 'sp-lab1' && t !== 'Door controller') || (sp.id === 'sp-ea210' && t === 'Door controller')
    const stale = sp.id === 'sp-b204' && t === 'Room controller'
    return {
      id: `${sp.code}-${shortType(t)}${k}`,
      name: defaultDeviceName(sp.name, t),
      type: t,
      spaceId: sp.id,
      model: modelOf[t],
      network: IOT_NETWORK,
      status: offline ? 'Offline' : stale ? 'Stale' : 'Online',
      capabilities: capsOf[t],
      lastSeen: offline ? '3 h ago' : stale ? '18 min ago' : `${((i * 7 + k * 5) % 50) + 5} s ago`,
      maintenance: k % 4 === 0 ? 'Service due Dec 2026' : 'No action needed',
      autoOffEligible: AUTO_OFF_TYPES.includes(t),
    }
  })
}

export const seedDevices: Device[] = seedSpaces.flatMap(devicesFor)
export const modelFor = (t: DeviceType) => modelOf[t]

// Devices found on the network that are waiting to be paired (used by the pairing wizard).
export interface Discovered {
  key: string
  type: DeviceType
  label: string
  network: string
  ip: string
  pairing: string
}

export function discoveredFor(sp: Space): Discovered[] {
  const seed = sp.code.split('').reduce((n, c) => n + c.charCodeAt(0), 0)
  const hex = (n: number) => ((seed * 97 + n * 4099) % 65535).toString(16).toUpperCase().padStart(4, '0')
  const code = (n: number) => String(((seed * 7919 + n * 104729) % 900000) + 100000)
  return [
    { key: 'd1', type: 'Interactive display', label: `Display-${hex(1)}`, network: IOT_NETWORK, ip: `10.20.120.${(seed % 90) + 40}`, pairing: code(1) },
    { key: 'd2', type: 'Lights', label: `DALI-Gateway-${hex(2)}`, network: IOT_NETWORK, ip: `10.20.120.${(seed % 90) + 41}`, pairing: code(2) },
    { key: 'd3', type: 'Air-conditioning', label: `AC-Bridge-${hex(3)}`, network: IOT_NETWORK, ip: `10.20.120.${(seed % 90) + 42}`, pairing: code(3) },
    { key: 'd4', type: 'PTZ camera', label: `PTZ-Cam-${hex(4)}`, network: 'Campus-Guest (Wi-Fi)', ip: `172.16.8.${(seed % 90) + 10}`, pairing: code(4) },
  ]
}

// ---------------- Network incidents (detected automatically) ----------------
export type IncidentStatus = 'New' | 'Acknowledged' | 'Investigating' | 'On hold' | 'Resolved' | 'False positive'
export type Severity = 'High' | 'Medium' | 'Low'
export type DetectionSource = 'Wireless intrusion detection' | 'Firewall (IPS)' | 'DNS security' | 'Network access control' | 'Wi-Fi sign-in (identity)' | 'Wi-Fi controller' | 'Endpoint agent'

export const detectionSources: DetectionSource[] = ['Wireless intrusion detection', 'Firewall (IPS)', 'DNS security', 'Network access control', 'Wi-Fi sign-in (identity)', 'Wi-Fi controller', 'Endpoint agent']

export interface NetPolicy {
  id: string
  name: string
  category: string
  detects: string
  source: DetectionSource
  scope: string
  schedule: string
  severity: Severity
  response: string
  active: boolean
  hitsToday: number
}

export const seedPolicies: NetPolicy[] = [
  { id: 'pol-rogue', name: 'Rogue or look-alike access points', category: 'Rogue access point', detects: 'Access points not owned by the university, or names copying Campus-WiFi', source: 'Wireless intrusion detection', scope: 'All campus Wi-Fi', schedule: 'Always', severity: 'High', response: 'Record, alert security, locate access point', active: true, hitsToday: 1 },
  { id: 'pol-brute', name: 'Repeated failed Wi-Fi sign-ins', category: 'Credential attack', detects: '10 or more failed sign-ins on one account within 5 minutes', source: 'Wi-Fi sign-in (identity)', scope: 'Campus-WiFi and eduroam', schedule: 'Always', severity: 'High', response: 'Record, alert security, request account lock', active: true, hitsToday: 2 },
  { id: 'pol-malware', name: 'Malware and command-and-control traffic', category: 'Malware', detects: 'Connections to known malicious or command-and-control domains', source: 'DNS security', scope: 'All campus networks', schedule: 'Always', severity: 'High', response: 'Record, block domain, request device isolation', active: true, hitsToday: 1 },
  { id: 'pol-unreg', name: 'Unregistered devices on campus networks', category: 'Unauthorised device', detects: 'Devices whose hardware address is not in the asset register', source: 'Network access control', scope: 'Lab LAN and Campus-IoT', schedule: 'Always', severity: 'Medium', response: 'Record, move device to guest network', active: true, hitsToday: 3 },
  { id: 'pol-scan', name: 'Port scanning and spoofing', category: 'Network attack', detects: 'Port scans, ARP spoofing and lateral movement between devices', source: 'Firewall (IPS)', scope: 'All campus networks', schedule: 'Always', severity: 'High', response: 'Record, alert security', active: true, hitsToday: 1 },
  { id: 'pol-exfil', name: 'Unusual data transfers', category: 'Data exfiltration', detects: 'Uploads above 10 GB to unknown services, DNS tunnelling', source: 'Firewall (IPS)', scope: 'Managed devices', schedule: 'Always', severity: 'Medium', response: 'Record, alert security', active: true, hitsToday: 0 },
  { id: 'pol-policy', name: 'Restricted apps and bypass tools', category: 'Policy breach', detects: 'Peer-to-peer file sharing, VPNs or proxies that bypass campus filtering', source: 'Firewall (IPS)', scope: 'Managed devices, ECE and Mechanical blocks first', schedule: 'Mon to Fri, 08:00 to 18:00', severity: 'Medium', response: 'Record, notify IT', active: true, hitsToday: 2 },
  { id: 'pol-drift', name: 'Network inconsistencies', category: 'Network inconsistency', detects: 'Access point settings that differ from the standard, address pools running out, access points offline', source: 'Wi-Fi controller', scope: 'All campus Wi-Fi', schedule: 'Always', severity: 'Low', response: 'Record, notify network operations', active: true, hitsToday: 2 },
]

export interface NetUser {
  name: string
  matric: string
  programme: string
}

export const engStudents: NetUser[] = [
  { name: 'Prajwal Gowda', matric: 'AR24ME118', programme: 'B.E. Mechanical Engineering, 5th semester' },
  { name: 'Sahana Kulkarni', matric: 'AR24EE086', programme: 'B.E. Electrical & Electronics, 5th semester' },
  { name: 'Mohammed Irfan', matric: 'AR25CV142', programme: 'B.E. Civil Engineering, 3rd semester' },
  { name: 'Kavya Rajendran', matric: 'AR25EC107', programme: 'B.E. Electronics & Communication, 3rd semester' },
  { name: 'Tejas Shenoy', matric: 'AR23EC031', programme: 'B.E. Electronics & Communication, 7th semester' },
  { name: 'Nayana Ravi', matric: 'AR25EE064', programme: 'B.E. Electrical & Electronics, 3rd semester' },
]

export interface IncidentNote {
  time: string
  by: string
  text: string
  status?: IncidentStatus
}

export interface Incident {
  id: string
  detected: string
  policyId: string
  category: string
  title: string
  evidence: string
  device: string
  deviceKind: string
  network: string
  source: DetectionSource
  location: string
  faculty: string
  user: NetUser | null
  severity: Severity
  status: IncidentStatus
  owner: string
  notes: IncidentNote[]
}

export const itStaff = ['Ravi (IT security)', 'Sunitha (IT security)', 'Naveen (Network ops)', 'Unassigned']

const opened = (time: string, source: string): IncidentNote => ({ time, by: 'System', text: `Detected automatically by ${source.toLowerCase()} and recorded.`, status: 'New' })

export const seedIncidents: Incident[] = [
  {
    id: 'NET-2026-0141', detected: '09:52', policyId: 'pol-rogue', category: 'Rogue access point', title: 'Look-alike Wi-Fi network "Campus-WiFi-Free" broadcasting',
    evidence: 'Unknown access point with hardware address 3C:84:6A:2F:91:0B, signal strongest near Room 301. 14 devices tried to connect.', device: 'Unknown access point', deviceKind: 'Access point (not university-owned)',
    network: 'Campus Wi-Fi airspace', source: 'Wireless intrusion detection', location: 'CSE Block, Level 1, near Room 301', faculty: 'Computer Science & Engineering', user: null, severity: 'High', status: 'Investigating', owner: 'Ravi (IT security)',
    notes: [opened('09:52', 'Wireless intrusion detection'), { time: '09:58', by: 'Ravi (IT security)', text: 'Acknowledged. Security guard sent to Level 1 to locate the device.', status: 'Acknowledged' }, { time: '10:05', by: 'Ravi (IT security)', text: 'Signal traced to a corridor socket. Checking with facilities.', status: 'Investigating' }],
  },
  {
    id: 'NET-2026-0140', detected: '09:31', policyId: 'pol-brute', category: 'Credential attack', title: '46 failed Wi-Fi sign-ins on one student account in 5 minutes',
    evidence: 'Failed sign-ins on account 22004531 from 3 different devices. Account locked automatically after 20 failures.', device: '3 devices (2 unknown)', deviceKind: 'Mixed',
    network: 'Campus-WiFi', source: 'Wi-Fi sign-in (identity)', location: 'ECE Block, Level 2', faculty: 'ECE, EEE, Mechanical and Civil', user: engStudents[0], severity: 'High', status: 'Acknowledged', owner: 'Sunitha (IT security)',
    notes: [opened('09:31', 'Wi-Fi sign-in service'), { time: '09:36', by: 'Sunitha (IT security)', text: 'Acknowledged. Contacting the student to reset the password.', status: 'Acknowledged' }],
  },
  {
    id: 'NET-2026-0139', detected: '08:47', policyId: 'pol-malware', category: 'Malware', title: 'Laptop contacted a known command-and-control domain',
    evidence: 'DNS request for a domain on the threat feed was blocked. Same device made 12 similar requests in an hour.', device: 'AR-LT-0412', deviceKind: 'University laptop',
    network: 'eduroam', source: 'DNS security', location: 'Mechanical Block, Ground floor', faculty: 'ECE, EEE, Mechanical and Civil', user: engStudents[2], severity: 'High', status: 'On hold', owner: 'Naveen (Network ops)',
    notes: [opened('08:47', 'DNS security'), { time: '09:02', by: 'Naveen (Network ops)', text: 'Device isolated from the network. Waiting for the student to bring it to the ICT counter for cleaning.', status: 'On hold' }],
  },
  {
    id: 'NET-2026-0138', detected: '08:15', policyId: 'pol-unreg', category: 'Unauthorised device', title: 'Unregistered device joined the lab network',
    evidence: 'Hardware address not in the asset register. Device moved to the guest network automatically.', device: 'Unregistered laptop', deviceKind: 'Unknown device',
    network: 'Lab LAN', source: 'Network access control', location: 'Electronics Lab E-210', faculty: 'ECE, EEE, Mechanical and Civil', user: null, severity: 'Medium', status: 'Resolved', owner: 'Naveen (Network ops)',
    notes: [opened('08:15', 'Network access control'), { time: '08:40', by: 'Naveen (Network ops)', text: 'Visiting contractor laptop. Given temporary guest access for the day.', status: 'Resolved' }],
  },
  {
    id: 'NET-2026-0135', detected: 'Yesterday 16:20', policyId: 'pol-scan', category: 'Network attack', title: 'Port scan across the lab subnet',
    evidence: 'Lab PC probed 254 addresses on 22 ports in 90 seconds.', device: 'MECH-M110-PC03', deviceKind: 'Lab PC',
    network: 'Lab LAN', source: 'Firewall (IPS)', location: 'Lecture Hall M-110', faculty: 'ECE, EEE, Mechanical and Civil', user: engStudents[4], severity: 'High', status: 'False positive', owner: 'Ravi (IT security)',
    notes: [opened('16:20', 'Firewall intrusion prevention'), { time: '16:55', by: 'Ravi (IT security)', text: 'Approved network security lab exercise (22EC81). Exception added for lab sessions.', status: 'False positive' }],
  },
]

// Events the automatic monitoring draws from to record new incidents.
export const liveEventPool: Omit<Incident, 'id' | 'detected' | 'status' | 'owner' | 'notes'>[] = [
  { policyId: 'pol-scan', category: 'Network attack', title: 'ARP spoofing detected on the lab network', evidence: 'A device claimed the gateway address and redirected traffic from 8 lab PCs.', device: 'ECE-E210-PC09', deviceKind: 'Lab PC', network: 'Lab LAN', source: 'Firewall (IPS)', location: 'Electronics Lab E-210', faculty: 'ECE, EEE, Mechanical and Civil', user: engStudents[1], severity: 'High' },
  { policyId: 'pol-unreg', category: 'Unauthorised device', title: 'Unregistered device on the IoT network', evidence: 'Unknown hardware address tried to reach room controllers on Campus-IoT. Blocked and moved to guest network.', device: 'Unknown device', deviceKind: 'Unknown device', network: 'Campus-IoT (VLAN 120)', source: 'Network access control', location: 'ECE Hall E-101', faculty: 'ECE, EEE, Mechanical and Civil', user: null, severity: 'Medium' },
  { policyId: 'pol-exfil', category: 'Data exfiltration', title: 'Possible DNS tunnelling from a college laptop', evidence: 'Unusually long and frequent DNS queries to a newly registered domain, about 300 MB in 20 minutes.', device: 'AR-LT-0611', deviceKind: 'University laptop', network: 'Campus-WiFi', source: 'DNS security', location: 'Mechanical Seminar Hall', faculty: 'ECE, EEE, Mechanical and Civil', user: engStudents[3], severity: 'High' },
  { policyId: 'pol-drift', category: 'Network inconsistency', title: 'Access point running outdated security settings', evidence: 'AP-MB0-02 is broadcasting with an older encryption mode that differs from the campus standard.', device: 'AP-MB0-02', deviceKind: 'University access point', network: 'Campus-WiFi', source: 'Wi-Fi controller', location: 'Mechanical Block, Ground floor', faculty: 'ECE, EEE, Mechanical and Civil', user: null, severity: 'Low' },
  { policyId: 'pol-brute', category: 'Credential attack', title: 'Sign-ins to one account from two countries within 10 minutes', evidence: 'Successful sign-in on campus, then a failed sign-in from overseas using the same account.', device: 'Student account 23005419', deviceKind: 'Account', network: 'eduroam', source: 'Wi-Fi sign-in (identity)', location: 'ECE Block, Level 1', faculty: 'ECE, EEE, Mechanical and Civil', user: engStudents[5], severity: 'Medium' },
  { policyId: 'pol-policy', category: 'Policy breach', title: 'VPN used to bypass campus filtering', evidence: 'Unapproved VPN client connected during teaching hours on a college laptop.', device: 'AR-LT-0533', deviceKind: 'University laptop', network: 'Campus-WiFi', source: 'Firewall (IPS)', location: 'Lecture Hall M-110', faculty: 'ECE, EEE, Mechanical and Civil', user: engStudents[2], severity: 'Medium' },
  { policyId: 'pol-drift', category: 'Network inconsistency', title: 'Wi-Fi address pool almost exhausted', evidence: '97% of addresses in use on the Mechanical Block pool. New devices may fail to connect.', device: 'DHCP pool MECH-WIFI', deviceKind: 'Network service', network: 'Campus-WiFi', source: 'Wi-Fi controller', location: 'Mechanical Block', faculty: 'ECE, EEE, Mechanical and Civil', user: null, severity: 'Low' },
  { policyId: 'pol-rogue', category: 'Rogue access point', title: 'Personal hotspot named "eduroam" detected', evidence: 'A phone hotspot is copying the eduroam name, which can capture sign-in details.', device: 'Unknown access point', deviceKind: 'Access point (not university-owned)', network: 'Campus Wi-Fi airspace', source: 'Wireless intrusion detection', location: 'ECE Block, Level 2', faculty: 'ECE, EEE, Mechanical and Civil', user: null, severity: 'High' },
]

export const usageByHour = [
  { hour: '07', down: 42, up: 6 },
  { hour: '08', down: 188, up: 31 },
  { hour: '09', down: 296, up: 54 },
  { hour: '10', down: 342, up: 61 },
  { hour: '11', down: 318, up: 57 },
  { hour: '12', down: 254, up: 40 },
  { hour: '13', down: 201, up: 33 },
  { hour: '14', down: 287, up: 49 },
  { hour: '15', down: 265, up: 46 },
  { hour: '16', down: 198, up: 35 },
  { hour: '17', down: 120, up: 19 },
]

export const usageByCategory = [
  { label: 'Learning platforms and library', value: 34 },
  { label: 'Cloud storage and collaboration', value: 21 },
  { label: 'Software updates', value: 14 },
  { label: 'Video conferencing', value: 12 },
  { label: 'Search and general web', value: 9 },
  { label: 'Video streaming', value: 6 },
  { label: 'Blocked or suspicious', value: 4 },
]

export const usageByBuilding = [
  { label: 'ECE Block', value: 1240 },
  { label: 'Mechanical Block', value: 980 },
  { label: 'CSE Block', value: 1410 },
  { label: 'Management Studies', value: 760 },
  { label: 'Main Auditorium', value: 210 },
]

export const telemetrySources = [
  { name: 'Wireless intrusion detection', kind: 'Scans campus airspace for rogue access points', last: '8 s ago', state: 'Live' as const },
  { name: 'Firewall (IPS)', kind: 'Intrusion prevention and traffic analysis', last: '12 s ago', state: 'Live' as const },
  { name: 'DNS security', kind: 'Blocks malicious and command-and-control domains', last: '20 s ago', state: 'Live' as const },
  { name: 'Network access control', kind: 'Checks every device against the asset register', last: '15 s ago', state: 'Live' as const },
  { name: 'Wi-Fi sign-in (identity)', kind: 'Sign-in attempts on Campus-WiFi and eduroam', last: '6 s ago', state: 'Live' as const },
  { name: 'Endpoint agent', kind: 'University laptops, reports from any network', last: '18 min ago', state: 'Stale' as const },
]

// ---------------- Audit log ----------------
export interface AuditEntry {
  id: string
  time: string
  actor: string
  area: 'Rooms' | 'Devices' | 'Network' | 'Doors' | 'Attendance' | 'Automation' | 'Reports' | 'Access'
  action: string
  target: string
  detail?: string
}

export const seedAudit: AuditEntry[] = [
  { id: 'au5', time: '10:05', actor: 'Ravi (IT security)', area: 'Network', action: 'Changed incident status', target: 'NET-2026-0141', detail: 'Acknowledged to Investigating' },
  { id: 'au4', time: '09:02', actor: 'Naveen (Network ops)', area: 'Network', action: 'Put incident on hold', target: 'NET-2026-0139', detail: 'Device isolated, waiting for cleaning' },
  { id: 'au3', time: '08:55', actor: 'Dr. Lakshmi Narayan', area: 'Reports', action: 'Exported report', target: 'Attendance by department, week 6' },
  { id: 'au2', time: '08:20', actor: 'Facilities admin', area: 'Devices', action: 'Paired device', target: 'CSE-R201 front display', detail: 'Pairing number verified, Campus-IoT (VLAN 120)' },
  { id: 'au1', time: '08:02', actor: 'Facilities admin', area: 'Rooms', action: 'Changed room state', target: 'CSE-LAB1', detail: 'Operational to Under maintenance' },
]

// ---------------- Door schedules (Day 2) ----------------
export interface DoorSchedule {
  id: string
  name: string
  days: number[] // 1 = Monday ... 6 = Saturday, 0 = Sunday
  unlock: string // HH:MM
  lock: string
}

export const DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export const seedDoorSchedules: DoorSchedule[] = [
  { id: 'ds-teach', name: 'Teaching rooms', days: [1, 2, 3, 4, 5], unlock: '08:00', lock: '17:00' },
  { id: 'ds-lab', name: 'Labs', days: [1, 2, 3, 4, 5], unlock: '08:30', lock: '18:00' },
  { id: 'ds-aud', name: 'Auditoriums and events', days: [1, 2, 3, 4, 5, 6], unlock: '07:30', lock: '22:00' },
]

export const scheduleForType = (t: SpaceType) => (t === 'Lab' ? 'ds-lab' : t === 'Auditorium' || t === 'Control room' ? 'ds-aud' : 'ds-teach')

export interface DoorException {
  id: string
  name: string
  dates: string
  scope: string
  behaviour: string
  approvedBy: string
}

export const seedDoorExceptions: DoorException[] = [
  { id: 'ex1', name: 'Valmiki Jayanti holiday', dates: 'Mon 26 Oct 2026', scope: 'Teaching rooms', behaviour: 'Stay locked all day', approvedBy: 'Facilities admin' },
  { id: 'ex2', name: 'Graduation day rehearsal', dates: 'Sat 24 Oct 2026', scope: 'Main Auditorium', behaviour: 'Open 07:00 to 22:00', approvedBy: 'Dr. Lakshmi Narayan' },
  { id: 'ex3', name: 'Deepavali and Balipadyami', dates: 'Sun 8 Nov to Mon 9 Nov 2026', scope: 'Teaching rooms', behaviour: 'Stay locked all day', approvedBy: 'Facilities admin' },
]

// ---------------- Inactivity automation (Day 2) ----------------
export interface AutoRule {
  id: string
  name: string
  appliesTo: SubType[]
  minutes: number
  devices: DeviceType[]
  window: string
  active: boolean
  paused: boolean
}

export const seedAutoRules: AutoRule[] = [
  { id: 'ar-halls', name: 'Lecture halls and auditoriums', appliesTo: ['Lecture hall', 'Auditorium'], minutes: 15, devices: ['Projector', 'Interactive display', 'Lights', 'Air-conditioning'], window: 'Mon to Fri, 07:00 to 22:00', active: true, paused: false },
  { id: 'ar-small', name: 'Seminar and smart rooms', appliesTo: ['Seminar room', 'Smart room'], minutes: 10, devices: ['Interactive display', 'Lights', 'Fan', 'Air-conditioning'], window: 'Mon to Fri, 07:00 to 22:00', active: true, paused: false },
  { id: 'ar-labs', name: 'Labs', appliesTo: ['Lab'], minutes: 30, devices: ['Lights', 'Air-conditioning'], window: 'Every day', active: true, paused: false },
]

export interface AutoOutcome {
  id: string
  time: string
  room: string
  rule: string
  evidence: string
  off: string[]
  failed: string[]
}

export const seedAutoLog: AutoOutcome[] = [
  { id: 'ao2', time: '09:40', room: 'Smart Classroom E-201', rule: 'Seminar and smart rooms', evidence: 'People counter at 0 for 10 min after the 08:30 class', off: ['display', 'lights', 'fans', 'air-conditioning'], failed: [] },
  { id: 'ao1', time: 'Yesterday 18:25', room: 'ECE Hall E-101', rule: 'Lecture halls and auditoriums', evidence: 'People counter at 0 for 15 min after the last class', off: ['projector', 'display', 'lights', 'air-conditioning'], failed: [] },
]
