import TaskModel from '../data/task-model';
import {mockTasks} from '../data/mock-tasks';

const RESPONSE_DELAY = 400;

const clone = (data) => JSON.parse(JSON.stringify(data));

const delay = (payload) => new Promise((resolve) => {
  setTimeout(() => resolve(payload), RESPONSE_DELAY);
});

export default class MockApi {
  constructor() {
    this._tasks = clone(mockTasks);
  }

  getTasks() {
    return delay(clone(this._tasks))
      .then(TaskModel.parseTasks);
  }

  createTask({task}) {
    const raw = typeof task.toRAW === 'function' ? task.toRAW() : clone(task);

    if (!raw.id) {
      raw.id = String(Date.now());
    }

    this._tasks.push(raw);

    return delay(TaskModel.parseTask(clone(raw)));
  }

  updateTask({id, data}) {
    const index = this._tasks.findIndex((task) => String(task.id) === String(id));

    if (index === -1) {
      return delay().then(() => {
        throw new Error(`404: task ${id} not found`);
      });
    }

    const raw = clone(data);
    raw.id = id;
    this._tasks[index] = raw;

    return delay(TaskModel.parseTask(clone(raw)));
  }

  deleteTask({id}) {
    const index = this._tasks.findIndex((task) => String(task.id) === String(id));

    if (index === -1) {
      return delay().then(() => {
        throw new Error(`404: task ${id} not found`);
      });
    }

    this._tasks.splice(index, 1);

    return delay();
  }

  syncTasks({tasks}) {
    this._tasks = clone(tasks);

    return delay(clone(this._tasks));
  }
}
