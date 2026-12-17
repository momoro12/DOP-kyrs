import test from 'node:test';
import assert from 'node:assert/strict';
import { TaskManager } from '../src/task-manager.js';

test('новый список пуст', () => {
  assert.deepEqual(new TaskManager().list(), []);
});

test('добавление убирает пробелы и назначает последовательные id', () => {
  const manager = new TaskManager();
  assert.deepEqual(manager.add('  Изучить Git  '), {
    id: 1, title: 'Изучить Git', completed: false,
  });
  assert.equal(manager.add('Создать ветку').id, 2);
  assert.equal(manager.list().length, 2);
});

test('пустые названия и неверные типы отклоняются без создания задачи', () => {
  const manager = new TaskManager();
  for (const title of ['', '   ', null, undefined, 42, {}]) {
    assert.throws(() => manager.add(title), TypeError);
  }
  assert.equal(manager.add('Корректная задача').id, 1);
});

test('возвращённые объекты не позволяют менять внутренний список', () => {
  const manager = new TaskManager();
  const task = manager.add('Оригинал');
  task.title = 'Подмена';
  const list = manager.list();
  list[0].title = 'Ещё подмена';
  list.push({ id: 100 });
  assert.deepEqual(manager.list(), [{ id: 1, title: 'Оригинал', completed: false }]);
});

test('выполнение изменяет только выбранную задачу и повторяется безопасно', () => {
  const manager = new TaskManager();
  manager.add('Первая');
  manager.add('Вторая');
  const result = manager.complete(2);
  assert.equal(result.completed, true);
  result.completed = false;
  manager.complete(2);
  assert.deepEqual(manager.list().map(task => task.completed), [false, true]);
});

test('несуществующие id отклоняются и не меняют задачи', () => {
  const manager = new TaskManager();
  manager.add('Первая');
  for (const id of [0, -1, 100, '1', null, undefined]) {
    assert.throws(() => manager.complete(id), RangeError);
  }
  assert.equal(manager.list()[0].completed, false);
});

test('статистика пустого списка не содержит задач', () => {
  assert.deepEqual(new TaskManager().stats(), { total: 0, completed: 0, pending: 0 });
});

test('статистика учитывает выполненные и оставшиеся задачи', () => {
  const manager = new TaskManager();
  manager.add('Прочитать');
  manager.add('Написать тесты');
  manager.add('Сдать работу');
  assert.deepEqual(manager.stats(), { total: 3, completed: 0, pending: 3 });
  manager.complete(1);
  assert.deepEqual(manager.stats(), { total: 3, completed: 1, pending: 2 });
  manager.complete(2);
  manager.complete(3);
  assert.deepEqual(manager.stats(), { total: 3, completed: 3, pending: 0 });
});
