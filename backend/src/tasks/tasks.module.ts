import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { Task } from './entities/task.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([Task])], // Asegúrate de importar la entidad Task aquí
  controllers: [TasksController],
  providers: [TasksService],
})
export class TasksModule {}
