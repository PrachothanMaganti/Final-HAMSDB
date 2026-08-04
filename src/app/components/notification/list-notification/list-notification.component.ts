import { Component, OnInit } from '@angular/core';
import { NotificationService } from 'src/app/services/notification/notification.service';
import { Notification } from 'src/app/models/notification/notification-model'
import { Router } from '@angular/router';
 
@Component({
  selector: 'app-notification-list',
  templateUrl: './list-notification.component.html',
  styleUrls: ['./list-notification.component.css']
})
export class NotificationListComponent implements OnInit {
  presentNotifications: Notification[] = [];
  pastNotifications: Notification[] = [];
  futureNotifications: Notification[] = [];
  selectedNotificationID: number | null = null;
 
  constructor(private notificationService: NotificationService) {}
 
  ngOnInit(): void {
    const patientId = sessionStorage.getItem('PatientID') ?? '';
    this.notificationService.getNotifications(patientId).subscribe((notifications: Notification[]) => {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
 
      this.presentNotifications = notifications.filter((n) => {
        const notificationDate = new Date(n.timestamp);
        const notificationDay = new Date(notificationDate.getFullYear(), notificationDate.getMonth(), notificationDate.getDate());
        return notificationDay.getTime() === today.getTime();
      });
 
      this.pastNotifications = notifications.filter((n) => {
        const notificationDate = new Date(n.timestamp);
        const notificationDay = new Date(notificationDate.getFullYear(), notificationDate.getMonth(), notificationDate.getDate());
        return notificationDay.getTime() < today.getTime();
      });
 
      this.futureNotifications = notifications.filter((n) => {
        const notificationDate = new Date(n.timestamp);
        const notificationDay = new Date(notificationDate.getFullYear(), notificationDate.getMonth(), notificationDate.getDate());
        return notificationDay.getTime() > today.getTime();
      });
    });
  }
 
  deleteNotification(notificationID: number, type: string): void {
    this.notificationService.deleteNotification(notificationID).subscribe(() => {
      this.updateNotificationLists();
      window.location.reload();
    });
    (error: any) => {
      console.error('Error deleting notifications:', error);

    }
  }


 
  private updateNotificationLists(): void {
    const patientId = localStorage.getItem('patientId') ?? '';
    this.notificationService.getNotifications(patientId).subscribe((notifications: Notification[]) => {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
 
      this.presentNotifications = notifications.filter((n) => {
        const notificationDate = new Date(n.timestamp);
        const notificationDay = new Date(notificationDate.getFullYear(), notificationDate.getMonth(), notificationDate.getDate());
        return notificationDay.getTime() === today.getTime();
      });
 
      this.pastNotifications = notifications.filter((n) => {
        const notificationDate = new Date(n.timestamp);
        const notificationDay = new Date(notificationDate.getFullYear(), notificationDate.getMonth(), notificationDate.getDate());
        return notificationDay.getTime() < today.getTime();
      });
 
      this.futureNotifications = notifications.filter((n) => {
        const notificationDate = new Date(n.timestamp);
        const notificationDay = new Date(notificationDate.getFullYear(), notificationDate.getMonth(), notificationDate.getDate());
        return notificationDay.getTime() > today.getTime();
      });
    });
    (error: any) => {
      console.error('Error updating notifications:', error);
    }
  }
}