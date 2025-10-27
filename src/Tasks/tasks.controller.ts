import { Controller, Get, Post, Put, Delete, Param, Body, Query, Res } from '@nestjs/common';
import { TasksService } from './tasks.service';
import type { Response } from 'express';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  getAll(@Query('status') status?: string) {
    return this.tasksService.getAll(status);
  }

  @Get(':id')
  getById(@Param('id') id: string, @Res() res: Response) {
    const tasks = this.tasksService.getById(+id);
    if (!tasks) return res.status(404).json({ error: 'Task not found' });
    return res.json(tasks);
  }

  @Post()
  create(@Body() body: { title: string; description: string }) {
    return this.tasksService.create(body.title, body.description);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() body: Partial<{ title: string; description: string }>,
    @Res() res: Response,
  ) {
    const updated = this.tasksService.update(+id, body);
    if (!updated) return res.status(404).json({ error: 'Task not found' });
    return res.json(updated);
  }
  @Delete(':id')
  delete(@Param('id') id: string, @Res() res: Response) {
    const success = this.tasksService.delete(+id);
    if (!success) return res.status(404).json({ error: 'Task not found' });
    return res.status(204).send();
  }
}