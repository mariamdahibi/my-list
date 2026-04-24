import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonInput,
  IonButton,
  IonList,
  IonCheckbox,
  IonLabel,
  IonCard,
  IonCardContent,
  IonSegment,
  IonSegmentButton,
  IonIcon,
  IonBadge,
  IonSearchbar,
  IonFab,
  IonFabButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  addOutline,
  trashOutline,
  listOutline,
  checkmarkDoneOutline,
  closeCircleOutline,
  checkmarkCircleOutline,
  createOutline,
  heart,
  heartOutline,
  shareSocialOutline,
  archiveOutline,
  calendarOutline,
  moonOutline,
  sunnyOutline
} from 'ionicons/icons';

type FilterType = 'all' | 'active' | 'done' | 'archived';
type PriorityType = 'high' | 'medium' | 'low';

interface Task {
  id: number;
  title: string;
  done: boolean;
  archived: boolean;
  favorite: boolean;
  priority: PriorityType;
  dueDate: string | null;
  createdAt: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonInput,
    IonButton,
    IonList,
    IonCheckbox,
    IonLabel,
    IonCard,
    IonCardContent,
    IonSegment,
    IonSegmentButton,
    IonIcon,
    IonBadge,
    IonSearchbar,
    IonFab,
    IonFabButton
  ]
})
export class HomePage {
  newTask = '';
  searchText = '';
  filter: FilterType = 'all';
  darkMode = true;

  tasks: Task[] = [
    {
      id: 1,
      title: 'Préparer interface Ionic',
      done: false,
      archived: false,
      favorite: true,
      priority: 'high',
      dueDate: null,
      createdAt: new Date().toISOString()
    },
    {
      id: 2,
      title: 'Ajouter mode sombre / clair',
      done: true,
      archived: false,
      favorite: false,
      priority: 'medium',
      dueDate: null,
      createdAt: new Date().toISOString()
    }
  ];

  constructor() {
    addIcons({
      addOutline,
      trashOutline,
      listOutline,
      checkmarkDoneOutline,
      closeCircleOutline,
      checkmarkCircleOutline,
      createOutline,
      heartOutline,
      heart,
      shareSocialOutline,
      archiveOutline,
      calendarOutline,
      moonOutline,
      sunnyOutline
    });
  }

  addTask() {
    const value = this.newTask.trim();

    if (!value) {
      return;
    }

    const exists = this.tasks.some(
      task => task.title.toLowerCase() === value.toLowerCase() && !task.archived
    );

    if (exists) {
      return;
    }

    this.tasks.unshift({
      id: Date.now(),
      title: value,
      done: false,
      archived: false,
      favorite: false,
      priority: 'medium',
      dueDate: null,
      createdAt: new Date().toISOString()
    });

    this.newTask = '';
  }

  deleteTask(taskId: number) {
    this.tasks = this.tasks.filter(task => task.id !== taskId);
  }

  toggleTask(task: Task) {
    task.done = !task.done;
  }

  toggleFavorite(task: Task) {
    task.favorite = !task.favorite;
  }

  toggleArchive(task: Task) {
    task.archived = !task.archived;
  }

  markAllAsDone() {
    this.tasks = this.tasks.map(task => ({
      ...task,
      done: task.archived ? task.done : true
    }));
  }

  clearCompleted() {
    this.tasks = this.tasks.filter(task => !task.done);
  }

  resetTasks() {
    this.tasks = [];
    this.newTask = '';
    this.searchText = '';
    this.filter = 'all';
  }

  toggleTheme() {
    this.darkMode = !this.darkMode;
    document.body.classList.toggle('light-theme', !this.darkMode);
  }

  remainingTasks(): number {
    return this.tasks.filter(task => !task.done && !task.archived).length;
  }

  completedTasks(): number {
    return this.tasks.filter(task => task.done && !task.archived).length;
  }

  archivedTasksCount(): number {
    return this.tasks.filter(task => task.archived).length;
  }

  totalTasks(): number {
    return this.tasks.filter(task => !task.archived).length;
  }

  filteredTasks(): Task[] {
    let result = [...this.tasks];

    if (this.filter === 'all') {
      result = result.filter(task => !task.archived);
    }

    if (this.filter === 'active') {
      result = result.filter(task => !task.done && !task.archived);
    }

    if (this.filter === 'done') {
      result = result.filter(task => task.done && !task.archived);
    }

    if (this.filter === 'archived') {
      result = result.filter(task => task.archived);
    }

    if (this.searchText.trim()) {
      const term = this.searchText.toLowerCase().trim();
      result = result.filter(task => task.title.toLowerCase().includes(term));
    }

    return result;
  }

  getPriorityLabel(priority: PriorityType): string {
    if (priority === 'high') return 'Haute';
    if (priority === 'medium') return 'Moyenne';
    return 'Basse';
  }

  getPriorityColor(priority: PriorityType): string {
    if (priority === 'high') return 'danger';
    if (priority === 'medium') return 'warning';
    return 'success';
  }

  trackByTaskId(index: number, task: Task): number {
    return task.id;
  }
}