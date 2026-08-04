export interface AppointmentDto {
    appointmentID: number;
    patientID: number;
    doctorId: number;
    appointmentDate: string;
    status: string | null;
    timeSlotID: number;
  }
   