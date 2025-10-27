import { Module } from '@nestjs/common';
import { TasksModule } from './Tasks/tasks.module';

@Module({
  imports: [TasksModule],
})
export class AppModule {}