import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { DataSource, Repository } from 'typeorm';
import { AppModule } from './../src/app.module';
import { Task } from './../src/tasks/entities/task.entity';

interface TaskResponse {
  id: string;
  title: string;
  description?: string;
  isCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ErrorResponse {
  message: string[];
  error: string;
  statusCode: number;
}

describe('TasksController (e2e)', () => {
  let app: INestApplication;
  let tasksRepository: Repository<Task>;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();

    const dataSource = app.get(DataSource);
    tasksRepository = dataSource.getRepository(Task);
  });

  beforeEach(async () => {
    await tasksRepository.clear();
  });

  afterAll(async () => {
    await app.close();
  });

  const getHttpServer = (): Parameters<typeof request>[0] =>
    app.getHttpServer() as Parameters<typeof request>[0];

  it('creates a task with POST /tasks', async () => {
    const response = await request(getHttpServer())
      .post('/tasks')
      .send({
        title: 'Comprar pan',
        description: 'Integral',
      })
      .expect(201);

    const body = response.body as TaskResponse;

    expect(body).toMatchObject({
      title: 'Comprar pan',
      description: 'Integral',
      isCompleted: false,
    });
    expect(body.id).toEqual(expect.any(String));
    expect(body.createdAt).toEqual(expect.any(String));
    expect(body.updatedAt).toEqual(expect.any(String));
  });

  it('lists tasks with GET /tasks', async () => {
    await tasksRepository.save(
      tasksRepository.create([
        { title: 'Primera tarea' },
        { title: 'Segunda tarea', isCompleted: true },
      ]),
    );

    const response = await request(getHttpServer()).get('/tasks').expect(200);
    const body = response.body as TaskResponse[];

    expect(body).toHaveLength(2);
    expect(body.map((task) => task.title)).toEqual(
      expect.arrayContaining(['Primera tarea', 'Segunda tarea']),
    );
  });

  it('marks a task as completed with PATCH /tasks/:id', async () => {
    const task = await tasksRepository.save(
      tasksRepository.create({
        title: 'Tarea pendiente',
      }),
    );

    const response = await request(getHttpServer())
      .patch(`/tasks/${task.id}`)
      .send({ isCompleted: true })
      .expect(200);
    const body = response.body as TaskResponse;

    expect(body).toMatchObject({
      id: task.id,
      title: 'Tarea pendiente',
      isCompleted: true,
    });
  });

  it('filters tasks by isCompleted with GET /tasks?isCompleted=true', async () => {
    await tasksRepository.save(
      tasksRepository.create([
        { title: 'Completada', isCompleted: true },
        { title: 'Pendiente', isCompleted: false },
      ]),
    );

    const response = await request(getHttpServer())
      .get('/tasks?isCompleted=true')
      .expect(200);
    const body = response.body as TaskResponse[];

    expect(body).toHaveLength(1);
    expect(body[0]).toMatchObject({
      title: 'Completada',
      isCompleted: true,
    });
  });

  it('filters tasks by title search with GET /tasks?search=compra', async () => {
    await tasksRepository.save(
      tasksRepository.create([
        { title: 'Lista de compras' },
        { title: 'Llamar al banco' },
      ]),
    );

    const response = await request(getHttpServer())
      .get('/tasks?search=compra')
      .expect(200);
    const body = response.body as TaskResponse[];

    expect(body).toHaveLength(1);
    expect(body[0]).toMatchObject({
      title: 'Lista de compras',
    });
  });

  it('rejects POST /tasks without title', async () => {
    const response = await request(getHttpServer())
      .post('/tasks')
      .send({
        description: 'Sin titulo',
      })
      .expect(400);
    const body = response.body as ErrorResponse;

    expect(body.message).toContain('title should not be empty');
  });

  it('rejects GET /tasks with invalid isCompleted filter', async () => {
    const response = await request(getHttpServer())
      .get('/tasks?isCompleted=invalid')
      .expect(400);
    const body = response.body as ErrorResponse;

    expect(body.message).toContain('isCompleted must be a boolean value');
  });
});
