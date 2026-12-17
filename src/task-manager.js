export class TaskManager {
  #tasks = [];
  #nextId = 1;

  add(title) {
    if (typeof title !== 'string' || title.trim().length === 0) {
      throw new TypeError('Название задачи должно быть непустой строкой');
    }
    const task = { id: this.#nextId++, title: title.trim(), completed: false };
    this.#tasks.push(task);
    return { ...task };
  }

  complete(id) {
    const task = this.#tasks.find(task => task.id === id);
    if (!task) throw new RangeError('Задача не найдена');
    task.completed = true;
    return { ...task };
  }

  stats() {
    const total = this.#tasks.length;
    const completed = this.#tasks.filter(task => task.completed).length;
    return { total, completed, pending: total - completed };
  }

  list() {
    return this.#tasks.map(task => ({ ...task }));
  }
}
