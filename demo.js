import { TaskManager } from './src/task-manager.js';

const manager = new TaskManager();
manager.add('Создать репозиторий');
manager.add('Настроить GitHub Actions');
manager.add('Объединить ветку в main');
manager.complete(1);
console.log('Учебный менеджер задач');
console.table(manager.list());
console.log('Статистика:', manager.stats());
