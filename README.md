# DOP-kyrs — учебный менеджер задач

[![Tests](https://github.com/momoro12/DOP-kyrs/actions/workflows/tests.yml/badge.svg)](https://github.com/momoro12/DOP-kyrs/actions/workflows/tests.yml)

**Автор:** Суровенко Михаил Сергеевич  
**Группа:** БИН-23-1

Проект для зачёта по Git и автоматизации на GitHub. Менеджер задач
умеет добавлять задачи, показывать список, отмечать выполнение и считать
статистику. Данные хранятся в памяти до завершения программы.

## Запуск

Нужен Node.js 22 или новее. Внешних зависимостей нет, установка пакетов не требуется.

```sh
git clone https://github.com/momoro12/DOP-kyrs.git
cd DOP-kyrs
npm start
npm test
```

`npm start` запускает демонстрацию: создаёт три задачи, выполняет первую
и выводит список и статистику. `npm test` выполняет восемь тестов.

## Пример использования

```js
import { TaskManager } from './src/task-manager.js';

const manager = new TaskManager();
const task = manager.add('Подготовиться к зачёту');
manager.complete(task.id);
console.log(manager.list());
console.log(manager.stats()); // { total: 1, completed: 1, pending: 0 }
```

Пустое название вызывает TypeError. Выполнение неизвестной задачи вызывает
RangeError. Повторное выполнение разрешено. Возвращаемые объекты являются копиями.

## Структура

- `src/task-manager.js` — логика менеджера.
- `demo.js` — запускаемый пример.
- `test/task-manager.test.js` — тесты поведения и неверных входных данных.
- `.github/workflows/tests.yml` — автоматические проверки GitHub Actions.

## Автоматизация

Workflow Tests запускается при открытии и обновлении pull request в main,
при отправке коммитов в main и feature/task-manager, а также вручную.
Для pull request проверяется результат пробного слияния веток.
В двух заданиях, на Node.js 22 и 24, выполняются тесты и демонстрация.
После слияния push в main запускает повторную проверку.

Workflow использует официальные actions/checkout и actions/setup-node,
закреплённые на конкретных коммитах; ему достаточно права contents: read.

## Выполнение задания

После начального коммита в main сделаны три обновления в feature/task-manager:

1. Добавление и просмотр задач, первые четыре теста.
2. Выполнение задач, статистика, ещё четыре теста и демонстрация.
3. GitHub Actions и документация проекта.

Ветка объединяется в main через [pull request №1](https://github.com/momoro12/DOP-kyrs/pull/1)
обычным merge с сохранением трёх коммитов.

Для проверки работы откройте [историю main](https://github.com/momoro12/DOP-kyrs/commits/main/),
[pull request](https://github.com/momoro12/DOP-kyrs/pull/1)
и [запуски Actions](https://github.com/momoro12/DOP-kyrs/actions).

## Docker

Для запуска в контейнере достаточно Docker. Из корня проекта выполните команды по очереди.

```sh
docker build -t dop-kyrs .
docker run --rm dop-kyrs npm test
docker run --rm dop-kyrs
```

Первая команда собирает образ на базе Node.js 24 Alpine. Вторая запускает
восемь тестов, заменяя стандартную команду образа. Третья запускает
демонстрацию через `npm start`. Ожидаемый итог — три задачи, одна выполнена,
две остались. После вывода статистики программа завершается.
Флаг `--rm` удаляет завершившийся контейнер, образ остаётся.

В GitHub Actions откройте Tests → Docker. В журнале задания видны сборка
образа, результаты тестов и вывод демонстрации.
