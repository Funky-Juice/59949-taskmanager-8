import {renderFilters, renderTasks} from './screen/tasks-screen';
import {filtersList} from './data/data';
import Provider from './services/provider';
import MockApi from './services/mock-api';
import Store from './services/store';
import './menu';

const messageContainer = document.querySelector('.board__no-tasks');
const tasksContainer = document.querySelector('.board__tasks');

const TASKS_STORE_KEY = 'tasks-store-key';

const api = new MockApi();
const store = new Store({key: TASKS_STORE_KEY, storage: localStorage});
export const provider = new Provider({api, store, generateId: () => String(Date.now())});

window.addEventListener('offline', () => (document.title = `${document.title} [OFFLINE]`));
window.addEventListener('online', () => {
  document.title = document.title.split('[OFFLINE]')[0];
  provider.syncTasks();
});


export let tasksData = [];

export const fetchTasks = () => {
  messageContainer.innerText = 'Loading tasks...';
  messageContainer.classList.remove('visually-hidden');
  tasksContainer.innerHTML = '';

  provider.getTasks()
    .then((tasks) => {
      messageContainer.classList.add('visually-hidden');
      tasksData = tasks;
      renderFilters(filtersList, tasksData);
      renderTasks(tasksData);
    })
    .catch(() => {
      messageContainer.innerHTML = `Something went wrong while loading your tasks.${'<br>'}
      Check your connection or try again later.`;
    });
};

fetchTasks();
