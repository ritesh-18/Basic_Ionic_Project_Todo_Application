import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonCheckbox, IonInput, IonButton, IonIcon, IonFab, IonFabButton, AlertController, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonChip, IonListHeader, IonButtons } from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Task, TaskService } from '../services/task.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonChip,
    IonCheckbox,
    IonInput,
    IonButton,
    IonIcon,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonLabel,
    IonList,
    IonButtons
],
})
export class HomePage implements OnInit {
  tasks: Task[] = [];
  newTask: Omit<Task, 'id' | 'completed'> = { name: '', details: '' };
  isEditing = false;
  currentTaskId: string | null = null;

  constructor(
    private taskService: TaskService,
    private alertController: AlertController
  ) {}

  ngOnInit() {
    this.tasks = this.taskService.getTasks();
  }

  addTask() {
    if (!this.newTask.name || !this.newTask.details) {
      this.presentErrorToast('Task name and details are required.');
      return;
    }

    if (this.isEditing && this.currentTaskId) {
      this.taskService.updateTask({
        id: this.currentTaskId,
        ...this.newTask,
        completed:
          this.tasks.find((t) => t.id === this.currentTaskId)?.completed ??
          false,
      });
      this.isEditing = false;
      this.currentTaskId = null;
    } else {
      this.taskService.addTask(this.newTask);
    }

    this.resetForm();
    this.tasks = this.taskService.getTasks();
  }

  editTask(task: Task) {
    this.isEditing = true;
    this.currentTaskId = task.id;
    this.newTask = { name: task.name, details: task.details };
  }

  async deleteTask(taskId: string) {
    const alert = await this.alertController.create({
      header: 'Confirm Deletion',
      message: 'Are you sure you want to delete this task?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Delete',
          handler: () => {
            this.taskService.deleteTask(taskId);
            this.tasks = this.taskService.getTasks();
          },
        },
      ],
    });

    await alert.present();
  }

  toggleCompletion(task: Task) {
    task.completed = !task.completed;
    this.taskService.updateTask(task);
  }

  private resetForm() {
    this.newTask = { name: '', details: '' };
  }

  private async presentErrorToast(message: string) {
    const toast = await this.taskService['presentToast'](message, 'danger');
  }
}