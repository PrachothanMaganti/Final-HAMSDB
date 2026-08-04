import { TimeSlot } from "./time-slot";

export interface Doctor {
    doctorId: number;
    name: string;
    email: string;
    availableTimeSlots: TimeSlot[];
  }