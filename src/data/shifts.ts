import type { Shift } from "../types/shift";

export const initialShifts: Shift[] = [
  {
    id: 1,
    employee: "Anna Virtanen",
    location: "Toimisto, Helsinki",
    startTime: "07:00",
    endTime: "11:00",
    status: "completed",
  },
  {
    id: 2,
    employee: "Mikko Laine",
    location: "As Oy Keskusta",
    startTime: "08:00",
    endTime: "12:00",
    status: "inProgress",
  },
  {
    id: 3,
    employee: "Laura Niemi",
    location: "Toimisto, Pasila",
    startTime: "09:00",
    endTime: "13:00",
    status: "absence",
  },
  {
    id: 4,
    employee: "Janne Koski",
    location: "Liiketila, Kamppi",
    startTime: "12:00",
    endTime: "16:00",
    status: "planned",
  },
  {
    id: 5,
    employee: "Anna Virtanen",
    location: "As Oy, Töölö",
    startTime: "12:00",
    endTime: "15:00",
    status: "planned",
  },
  {
  id: 6,
  employee: "Sofia Mäki",
  location: "Toimisto, Ruoholahti",
  startTime: "14:00",
  endTime: "17:00",
  status: "planned",
},
];