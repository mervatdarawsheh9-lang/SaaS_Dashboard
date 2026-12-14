import type { AttendanceRecord, AttendanceState } from '../types/hr';
import type { BadgeTone } from '../components/ui/Badge';

export const today = '2026-08-28';

export const attendanceStateMeta: Record<AttendanceState, {tone: BadgeTone;swatch: string;short: string;}> = {
  Present: { tone: 'accent', swatch: 'bg-accent', short: 'P' },
  Remote: { tone: 'slate', swatch: 'bg-slate', short: 'R' },
  Late: { tone: 'gold', swatch: 'bg-gold', short: 'L' },
  Absent: { tone: 'rose', swatch: 'bg-rose', short: 'A' },
  Leave: { tone: 'clay', swatch: 'bg-clay', short: 'V' },
  Holiday: { tone: 'neutral', swatch: 'bg-line-strong', short: 'H' }
};

/** Today's roster. One row per employee, in the order People Ops reviews them. */
export const todayAttendance: AttendanceRecord[] = [
{ employeeId: 'e-1001', date: today, state: 'Present', clockIn: '08:52', clockOut: '17:34', hours: 8.7 },
{ employeeId: 'e-1002', date: today, state: 'Remote', clockIn: '09:05', clockOut: '17:50', hours: 8.75 },
{ employeeId: 'e-1003', date: today, state: 'Present', clockIn: '09:12', clockOut: '18:02', hours: 8.8 },
{ employeeId: 'e-1004', date: today, state: 'Leave', clockIn: null, clockOut: null, hours: 0 },
{ employeeId: 'e-1005', date: today, state: 'Present', clockIn: '08:40', clockOut: '17:12', hours: 8.5 },
{ employeeId: 'e-1006', date: today, state: 'Remote', clockIn: '09:30', clockOut: '18:15', hours: 8.75 },
{ employeeId: 'e-1007', date: today, state: 'Present', clockIn: '08:35', clockOut: '17:05', hours: 8.5 },
{ employeeId: 'e-1008', date: today, state: 'Late', clockIn: '10:24', clockOut: '18:40', hours: 8.25 },
{ employeeId: 'e-1009', date: today, state: 'Remote', clockIn: '08:58', clockOut: '17:30', hours: 8.5 },
{ employeeId: 'e-1010', date: today, state: 'Present', clockIn: '09:00', clockOut: '17:45', hours: 8.75 },
{ employeeId: 'e-1011', date: today, state: 'Holiday', clockIn: null, clockOut: null, hours: 0 },
{ employeeId: 'e-1012', date: today, state: 'Present', clockIn: '08:20', clockOut: '18:55', hours: 10.5 },
{ employeeId: 'e-1013', date: today, state: 'Absent', clockIn: null, clockOut: null, hours: 0 },
{ employeeId: 'e-1014', date: today, state: 'Present', clockIn: '09:02', clockOut: '17:40', hours: 8.6 },
{ employeeId: 'e-1015', date: today, state: 'Present', clockIn: '08:45', clockOut: '16:50', hours: 8.1 },
{ employeeId: 'e-1016', date: today, state: 'Remote', clockIn: '09:40', clockOut: '17:05', hours: 7.4 }];


/**
 * Fourteen working days of history, one code per day, oldest first.
 * Codes map to attendanceStateMeta.short — P present, R remote, L late, A absent, V leave, H holiday.
 */
export const attendanceTimeline: {employeeId: string;days: string;}[] = [
{ employeeId: 'e-1001', days: 'PPRPPPPRPPHPPP' },
{ employeeId: 'e-1002', days: 'RRPRRPRRPLRPRR' },
{ employeeId: 'e-1003', days: 'PPPRPPPPRPHPPP' },
{ employeeId: 'e-1004', days: 'PPVVVVVVVVVVVV' },
{ employeeId: 'e-1005', days: 'PPPPPPPPRPHPPP' },
{ employeeId: 'e-1006', days: 'RPRRPRPRRPHRRR' },
{ employeeId: 'e-1007', days: 'PPPPPPPPPPHPPP' },
{ employeeId: 'e-1008', days: 'PLPPALPPLPHPLP' },
{ employeeId: 'e-1009', days: 'RRRRVVRRRRHRRR' },
{ employeeId: 'e-1010', days: 'PPPPPPPPPPHPPP' },
{ employeeId: 'e-1011', days: 'RRHRRHRRHRHRRH' },
{ employeeId: 'e-1012', days: 'PPRPPPRPPVHPPP' },
{ employeeId: 'e-1013', days: 'PPPLPPAPPPHPPA' },
{ employeeId: 'e-1014', days: 'PPPPRPPPPRHPPP' },
{ employeeId: 'e-1015', days: 'PPPPPPPPPPHPPP' },
{ employeeId: 'e-1016', days: 'RALRRARRALHRAR' }];


export const timelineDates = [
'11 Aug',
'12 Aug',
'13 Aug',
'14 Aug',
'15 Aug',
'18 Aug',
'19 Aug',
'20 Aug',
'21 Aug',
'22 Aug',
'25 Aug',
'26 Aug',
'27 Aug',
'28 Aug'];


export const attendanceCodeToState: Record<string, AttendanceState> = {
  P: 'Present',
  R: 'Remote',
  L: 'Late',
  A: 'Absent',
  V: 'Leave',
  H: 'Holiday'
};

/** Weekly average hours logged company-wide, oldest week first. */
export const weeklyHours = [
{ week: 'W29', hours: 37.4 },
{ week: 'W30', hours: 38.1 },
{ week: 'W31', hours: 36.2 },
{ week: 'W32', hours: 38.6 },
{ week: 'W33', hours: 39.2 },
{ week: 'W34', hours: 37.8 },
{ week: 'W35', hours: 38.4 }];