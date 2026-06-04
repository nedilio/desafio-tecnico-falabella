import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTaskDto } from './dto/create-task.dto';
import { FindAllTasksDto } from './dto/find-all-tasks.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task } from './entities/task.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private readonly tasksRepository: Repository<Task>,
  ) {}

  async create(createTaskDto: CreateTaskDto) {
    const task = this.tasksRepository.create(createTaskDto);
    return this.tasksRepository.save(task);
  }

  findAll(filters: FindAllTasksDto) {
    const queryBuilder = this.tasksRepository
      .createQueryBuilder('task')
      .orderBy('task.createdAt', 'DESC');

    if (typeof filters.isCompleted === 'boolean') {
      queryBuilder.andWhere('task.isCompleted = :isCompleted', {
        isCompleted: filters.isCompleted,
      });
    }

    if (filters.search) {
      queryBuilder.andWhere('task.title ILIKE :search', {
        search: `%${filters.search}%`,
      });
    }

    return queryBuilder.getMany();
  }

  async findOne(id: string) {
    const task = await this.tasksRepository.findOneBy({ id });

    if (!task) {
      throw new NotFoundException(`Task with id "${id}" not found`);
    }

    return task;
  }

  async update(id: string, updateTaskDto: UpdateTaskDto) {
    const task = await this.findOne(id);
    const updatedTask = this.tasksRepository.merge(task, updateTaskDto);

    return this.tasksRepository.save(updatedTask);
  }

  async remove(id: string) {
    const task = await this.findOne(id);
    await this.tasksRepository.remove(task);

    return task;
  }
}
