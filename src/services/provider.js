import TaskModel from '../data/task-model';
import {objectToArray} from '../utils';


export default class Provider {
  constructor({api, store, generateId}) {
    this._api = api;
    this._store = store;
    this._generateId = generateId;
    this._needSync = false;
  }

  _isOnline() {
    return window.navigator.onLine;
  }

  syncTasks() {
    return this._api.syncTasks({tasks: objectToArray(this._store.getAll())});
  }

  updateTask({id, data}) {
    if (this._isOnline()) {
      return this._api.updateTask({id, data})
        .then((updatedTask) => {
          this._store.setItem({key: updatedTask.id, item: updatedTask.toRAW()});
          return updatedTask;
        });
    }
    const task = data;
    this._needSync = true;
    this._store.setItem({key: task.id, item: task});
    return Promise.resolve(TaskModel.parseTask(task));

  }

  createTask({task}) {
    return this._api.createTask({task});
  }

  deleteTask({id}) {
    if (this._isOnline()) {
      return this._api.deleteTask({id})
        .then(() => {
          this._store.removeItem({key: id});
        });
    }
    this._needSync = true;
    this._store.removeItem({key: id});
    return Promise.resolve(true);

  }

  getTasks() {
    if (this._isOnline()) {
      return this._api.getTasks()
        .then((loadedTasks) => {
          loadedTasks.map((it) => this._store.setItem({key: it.id, item: it.toRAW()}));
          return loadedTasks;
        });
    }
    const rawTasksMap = this._store.getAll();
    const rawTasks = objectToArray(rawTasksMap);
    const tasks = TaskModel.parseTasks(rawTasks);
    return Promise.resolve(tasks);

  }
}
