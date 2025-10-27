import { Injectable } from '@nestjs/common';
import { Task } from './task.model';
import { readTasks, writeTasks } from './file-handler';

@Injectable()
export class TasksService {
  getAll(status?: string): Task[] {
    let tasks = readTasks();
    if (status) tasks = tasks.filter(t => t.status === status);
    return tasks;
  }

  getById(id: number): Task | undefined {
    return readTasks().find(t => t.id === id);
  }

  create(title: string, description: string): Task {
    const tasks = readTasks();
    const newTask: Task = {
      id: Date.now(),
      title,
      description,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    tasks.push(newTask);
    writeTasks(tasks);
    return newTask;
  }

  update(id: number, updates: Partial<Task>): Task | undefined {
    const tasks = readTasks();
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) return undefined;

    tasks[index] = {
      ...tasks[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    writeTasks(tasks);
    return tasks[index];
  }

  delete(id: number): boolean {
    const tasks = readTasks();
    const filtered = tasks.filter(t => t.id !== id);
    if (tasks.length === filtered.length) return false;
    writeTasks(filtered);
    return true;
  }
}