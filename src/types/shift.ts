export type ShiftStatus =
  | "planned"
  | "inProgress"
  | "completed"
  | "absence";

export interface Shift {
  id: number;
  employee: string;
  location: string;
  startTime: string;
  endTime: string;
  status: ShiftStatus;
}