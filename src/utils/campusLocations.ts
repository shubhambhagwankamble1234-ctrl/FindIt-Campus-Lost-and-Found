import type { FoundItem } from '../types';

export type CampusZoneId =
  | 'library'
  | 'canteen'
  | 'labs'
  | 'engineering'
  | 'parking'
  | 'auditorium';

export interface CampusZone {
  id: CampusZoneId;
  keywords: string[];
  x: number;
  y: number;
  w: number;
  h: number;
  labelY: number;
}

export const CAMPUS_ZONES: CampusZone[] = [
  {
    id: 'library',
    keywords: ['library', 'reading', 'carrel', 'study'],
    x: 42,
    y: 44,
    w: 176,
    h: 112,
    labelY: 96,
  },
  {
    id: 'canteen',
    keywords: ['canteen', 'cafeteria', 'food', 'mess', 'coffee', 'bench outside'],
    x: 42,
    y: 222,
    w: 162,
    h: 108,
    labelY: 272,
  },
  {
    id: 'labs',
    keywords: ['computer lab', 'labs', 'lab ', 'workstation', 'server', 'it block'],
    x: 280,
    y: 40,
    w: 184,
    h: 104,
    labelY: 88,
  },
  {
    id: 'engineering',
    keywords: ['engineering', 'workshop', 'drafting', 'mechanical', 'room 204', 'block b'],
    x: 526,
    y: 42,
    w: 192,
    h: 120,
    labelY: 98,
  },
  {
    id: 'auditorium',
    keywords: ['auditorium', 'lecture hall', 'hall c', 'pavilion', 'sports', 'seminar'],
    x: 286,
    y: 214,
    w: 204,
    h: 116,
    labelY: 268,
  },
  {
    id: 'parking',
    keywords: ['parking', 'bus stop', 'main gate', 'shuttle', 'bike', 'stand'],
    x: 548,
    y: 226,
    w: 170,
    h: 104,
    labelY: 274,
  },
];

export function matchItemToCampusZone(item: FoundItem): CampusZoneId | null {
  const text = `${item.location} ${item.description}`.toLowerCase();
  for (const zone of CAMPUS_ZONES) {
    if (zone.keywords.some((kw) => text.includes(kw))) {
      return zone.id;
    }
  }
  return null;
}

export function getItemsForZone(items: FoundItem[], zoneId: CampusZoneId): FoundItem[] {
  return items.filter((item) => matchItemToCampusZone(item) === zoneId);
}
