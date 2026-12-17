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

  list() {
    return this.#tasks.map(task => ({ ...task }));
  }
}
