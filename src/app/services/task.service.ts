import { Injectable } from '@angular/core';
import { ToastController } from '@ionic/angular/standalone';

export interface Task {
  id: string;
  name: string;
  details: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private tasks: Task[] = [];

  constructor(private toastController: ToastController) {
    const storedTasks = localStorage.getItem('tasks');
    if (storedTasks) {
      this.tasks = JSON.parse(storedTasks);
    }
  }

  getTasks(): Task[] {
    return this.tasks;
  }

  addTask(task: Omit<Task, 'id' | 'completed'>): void {
    const newTask: Task = {
      id: new Date().getTime().toString(),
      ...task,
      completed: false,
    };
    this.tasks.push(newTask);
    this.saveTasks();
    this.presentToast('Task added successfully');
  }

  updateTask(updatedTask: Task): void {
    const index = this.tasks.findIndex((task) => task.id === updatedTask.id);
    if (index > -1) {
      this.tasks[index] = updatedTask;
      this.saveTasks();
      this.presentToast('Task updated successfully');
    }
  }

  deleteTask(taskId: string): void {
    this.tasks = this.tasks.filter((task) => task.id !== taskId);
    this.saveTasks();
    this.presentToast('Task deleted successfully');
  }

  private saveTasks(): void {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

  private async presentToast(message: string, color: string = 'success') {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      color: color,
       position: 'top',
    });
    toast.present();
  }
}