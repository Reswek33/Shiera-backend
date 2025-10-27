import * as fs from 'fs';
import * as path from 'path';
import { Task } from './task.model';

const filePath = path.join(__dirname, '../../tasks.json');



function saveTasksToFile(tasks: any[]) {
  fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2));
}


export const readTasks = (): Task[] => {
  if (!fs.existsSync(filePath)) return [];
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
};

export const writeTasks = (tasks: Task[]) => {
  saveTasksToFile(tasks);
};
