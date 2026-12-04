import {getRandomValFromArr, getRandomDate, getRandomLengthArr, getObjectFromArr, generateData} from '../utils';
import {DATA} from './data';

let nextId = 1;

const createRawTask = () => ({
  'id': String(nextId++),
  'title': getRandomValFromArr(DATA.TITLE),
  'due_date': getRandomDate(7),
  'tags': getRandomLengthArr(DATA.TAGS, 3),
  'picture': `//picsum.photos/100/100?r=${Math.random()}`,
  'repeating_days': getObjectFromArr(DATA.DAYS),
  'color': getRandomValFromArr(DATA.COLORS),
  'is_favorite': false,
  'is_done': false,
});

export const mockTasks = generateData(createRawTask);
