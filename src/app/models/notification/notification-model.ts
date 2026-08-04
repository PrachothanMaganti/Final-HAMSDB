export class Notification {
    notificationID: number;
    patientID: number;
    message: string;
    timestamp: Date;
 
    constructor(notificationID: number, patientID: number, message: string, timestamp: Date) {
      this.notificationID = notificationID;
      this.patientID = patientID;
      this.message = message;
      this.timestamp = timestamp;
    }
  }