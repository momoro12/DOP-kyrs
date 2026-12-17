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
