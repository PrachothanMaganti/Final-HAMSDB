export interface TimeSlot {
    timeSlotID: number;
    date: string;
    startTime: string;
    endTime: string;
    isBooked: boolean;
    patientID?: number;
    isAvailable: boolean;
    cancelReason?: string;
  }