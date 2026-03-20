# Progress Block

## Описание

`Progress` — это компонент для отображения процесса выполнения задач в мобильных веб-приложениях.
Поддерживает три состояния:

* **Normal** – базовое состояние, где значение прогресса задаётся через `Value` (0–100).
* **Animated** – элементы блока вращаются по часовой стрелке.
* **Hidden** – блок скрывается со страницы.

## Быстрый старт

### Подключение

Добавьте HTML и скрипт:

```html
<div id="progress-root"></div>
<script src="script.js"></script>
```

### Создание блока

```js
const progress = createProgress({ value: 60, animated: false, hidden: false });
document.getElementById('progress-root').appendChild(progress.el);
```

### Управление блоком

```js
progress.setValue(75);       // Установить прогресс
progress.setAnimated(true);  // Включить анимацию
progress.setHidden(true);    // Скрыть блок
```

## Настройки через интерфейс

* **Value** – число от 0 до 100 (изменяет длину дуги прогресса)
* **Animate** – переключатель анимации
* **Hide** – переключатель скрытия блока
