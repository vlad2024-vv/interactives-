/* Public menu entries only. Control works reachable by direct URL are not added here. */
(() => {
"use strict";
const entries = [
  {
    "name": "Текстовий процесор",
    "desc": "Робота з текстовими документами: редагування та форматування тексту, списки, таблиці, зображення, параметри сторінки та гіперпосилання.",
    "icon": "📝",
    "path": "text-editor/index.html",
    "type": "Розділ",
    "section": "Кабінет інформатики",
    "group": "Навчальні розділи",
    "aliases": "",
    "target": false,
    "action": "Відкрити розділ"
  },
  {
    "name": "Електронні таблиці",
    "desc": "Введення та опрацювання даних, форматування таблиць, формули, функції, обчислення та практична робота з електронними таблицями.",
    "icon": "📊",
    "path": "spreadsheets/index.html",
    "type": "Розділ",
    "section": "Кабінет інформатики",
    "group": "Навчальні розділи",
    "aliases": "",
    "target": false,
    "action": "Відкрити розділ"
  },
  {
    "name": "Редактор презентацій",
    "desc": "Створення та оформлення презентацій, робота зі слайдами й об'єктами, анімація, гіперпосилання, кнопки дій та тригери.",
    "icon": "🖥️",
    "path": "presentations/index.html",
    "type": "Розділ",
    "section": "Кабінет інформатики",
    "group": "Навчальні розділи",
    "aliases": "",
    "target": false,
    "action": "Відкрити розділ"
  },
  {
    "name": "Програмування мовою Python",
    "desc": "Основи алгоритмізації та програмування, лінійні алгоритми, розгалуження, цикли, випадкові величини, практичні завдання та створення ігор.",
    "icon": "🐍",
    "path": "programming/index.html",
    "type": "Розділ",
    "section": "Кабінет інформатики",
    "group": "Навчальні розділи",
    "aliases": "",
    "target": false,
    "action": "Відкрити розділ"
  },
  {
    "name": "Аналіз даних та їх візуалізація",
    "desc": "Робота з інформацією та даними, їх упорядкування, аналіз, представлення у вигляді таблиць, діаграм та інших візуальних форм.",
    "icon": "📈",
    "path": "data-analysis/index.html",
    "type": "Розділ",
    "section": "Кабінет інформатики",
    "group": "Навчальні розділи",
    "aliases": "",
    "target": false,
    "action": "Відкрити розділ"
  },
  {
    "name": "Штучний інтелект",
    "desc": "Дослідження можливостей ШІ, робота з промптами, генерація зображень і відео, практичні експерименти та учнівські проєкти.",
    "icon": "🤖",
    "path": "artificial-intelligence/index.html",
    "type": "Розділ",
    "section": "Кабінет інформатики",
    "group": "Навчальні розділи",
    "aliases": "",
    "target": false,
    "action": "Відкрити розділ"
  },
  {
    "name": "Створення багаторівневих списків, вставлення спеціальних символів і формул",
    "desc": "Теоретичний матеріал про створення багаторівневих списків, роботу зі спеціальними символами та математичними формулами в текстовому документі.",
    "icon": "📚",
    "path": "text-editor/text-lecture-1.html",
    "type": "Теорія та вправи",
    "section": "Текстовий процесор",
    "group": "Навчальні матеріали",
    "aliases": "",
    "target": false,
    "action": "Відкрити матеріал"
  },
  {
    "name": "Перевірка знань: Текстовий процесор",
    "desc": "12 запитань про багаторівневі списки, спеціальні символи та математичні формули. Результат тестування зберігається в журналі.",
    "icon": "📝",
    "path": "text-editor/text-test-1.html",
    "type": "Тест",
    "section": "Текстовий процесор",
    "group": "Інтерактивні завдання",
    "aliases": "",
    "target": false,
    "action": "Пройти тест"
  },
  {
    "name": "Тренажер: Текстовий процесор",
    "desc": "Інтерактивні місії для повторення роботи з текстовими документами: редагування та форматування тексту, списки, таблиці, зображення, параметри сторінки та гіперпосилання.",
    "icon": "📝",
    "path": "text-editor/text-processor.html",
    "type": "Тренажер",
    "section": "Текстовий процесор",
    "group": "Інтерактивні тренажери",
    "aliases": "",
    "target": false,
    "action": "Відкрити тренажер"
  },
  {
    "name": "Тренажер: Електронні таблиці",
    "desc": "Шість практичних місій для закріплення навичок роботи з табличним процесором. Виконання завдань, робота з таблицями та перевірка результатів.",
    "icon": "📊",
    "path": "spreadsheets/spreadsheet-trainer.html",
    "type": "Тренажер",
    "section": "Електронні таблиці",
    "group": "Інтерактивні тренажери",
    "aliases": " Табличний процесор Інтерактивні тренажери 10 пілотні класи інформатики Практичне повторення основ роботи з електронними таблицями: дані, формули, функції, сортування, фільтрування та діаграми. Шість навчальних місій із підказками та перевіркою результатів.",
    "target": false,
    "action": "Відкрити тренажер"
  },
  {
    "name": "Тренажер: Редактор презентацій",
    "desc": "Практичні місії для повторення роботи з редактором презентацій: оформлення слайдів, робота з об'єктами, кнопки дій, гіперпосилання та тригери анімації.",
    "icon": "🎨",
    "path": "presentations/presentations.html",
    "type": "Тренажер",
    "section": "Редактор презентацій",
    "group": "Практична робота",
    "aliases": "",
    "target": false,
    "action": "Відкрити тренажер"
  },
  {
    "name": "Тест «Редактор презентацій»",
    "desc": "Підсумкова перевірка знань з планування презентації, оформлення слайдів, анімації, кнопок дій, гіперпосилань та тригерів анімації.",
    "icon": "📝",
    "path": "presentations/presentations_pidsumok.html",
    "type": "Тест",
    "section": "Редактор презентацій",
    "group": "Перевірка знань",
    "aliases": "",
    "target": false,
    "action": "Відкрити тест"
  },
  {
    "name": "Тест \"Редактор презентацій № 2\"",
    "desc": "Підсумкова перевірка знань з планування презентації, оформлення слайдів, анімації, кнопок дій, гіперпосилань та тригерів анімації.",
    "icon": "📝",
    "path": "presentations/winter-presentations.html",
    "type": "Тест",
    "section": "Редактор презентацій",
    "group": "Перевірка знань",
    "aliases": "",
    "target": false,
    "action": "Відкрити тест"
  },
  {
    "name": "Python Online",
    "desc": "Онлайн-середовище для написання, редагування та запуску програм мовою Python. Працюйте з кодом без встановлення додаткових програм.",
    "icon": "🐍",
    "path": "programming/python/python.html",
    "type": "Інструмент",
    "section": "Програмування мовою Python",
    "group": "Основи Python та інструменти програмування",
    "aliases": "",
    "target": false,
    "action": "Відкрити редактор"
  },
  {
    "name": "Повторення: алгоритми та виконавці. Python",
    "desc": "Навчальний тренажер для повторення основ програмування, аналізу умов задач, побудови алгоритмів та складання програм Python.",
    "icon": "🧩",
    "path": "algorithms/math-8.html",
    "type": "Теорія та вправи",
    "section": "Програмування мовою Python",
    "group": "Основи Python та інструменти програмування",
    "aliases": "",
    "target": false,
    "action": "Відкрити матеріали"
  },
  {
    "name": "Python Lab — Місія: алгоритм",
    "desc": "Практичні місії для роботи зі змінними, введенням і виведенням даних та арифметичними операціями.",
    "icon": "🐍",
    "path": "programming/python/basics/python-lab-8.html",
    "type": "Практична робота",
    "section": "Програмування мовою Python",
    "group": "Основи Python та інструменти програмування",
    "aliases": "",
    "target": false,
    "action": "Відкрити тренажер"
  },
  {
    "name": "Конструктор коду",
    "desc": "Інтерактивний конструктор Python",
    "icon": "📘",
    "path": "programming/python/python-block-lab.html",
    "type": "Інструмент",
    "section": "Програмування мовою Python",
    "group": "Основи Python та інструменти програмування",
    "aliases": "",
    "target": false,
    "action": "Відкрити тренажер"
  },
  {
    "name": "Python Lab 2 — Лінійні алгоритми",
    "desc": "Практичний тренажер для складання програм із лінійними алгоритмами: змінні, введення та виведення даних, арифметичні обчислення.",
    "icon": "🧮",
    "path": "programming/python/linear/python-lab-linear.html",
    "type": "Практична робота",
    "section": "Програмування мовою Python",
    "group": "Лінійні алгоритми",
    "aliases": "",
    "target": false,
    "action": "Відкрити тренажер"
  },
  {
    "name": "Python Lab 3 — Тести та лінійні алгоритми",
    "desc": "Практичний тренажер для закріплення знань про лінійні алгоритми та перевірки розуміння основ програмування.",
    "icon": "🧮",
    "path": "programming/python/linear/python-lab-3.html",
    "type": "Практична робота",
    "section": "Програмування мовою Python",
    "group": "Лінійні алгоритми",
    "aliases": "",
    "target": false,
    "action": "Відкрити тренажер"
  },
  {
    "name": "Python Lab 5 — Лінійні алгоритми",
    "desc": "Тестування та п’ять практичних задач на введення даних, арифметичні обчислення й побудову лінійних алгоритмів.",
    "icon": "🎄",
    "path": "programming/python/linear/python-lab-5.html",
    "type": "Практична робота",
    "section": "Програмування мовою Python",
    "group": "Лінійні алгоритми",
    "aliases": "",
    "target": false,
    "action": "Відкрити тренажер"
  },
  {
    "name": "Python Lab 9",
    "desc": "Зимовий практикум із Python: шість новорічних задач із поступовим ускладненням для закріплення.",
    "icon": "🎄",
    "path": "programming/python/linear/python-lab-9.html",
    "type": "Практична робота",
    "section": "Програмування мовою Python",
    "group": "Лінійні алгоритми",
    "aliases": "",
    "target": false,
    "action": "Відкрити тренажер"
  },
  {
    "name": "Python Lab 10",
    "desc": "Зимовий практикум із Python: чотирьох новорічних задач із поступовим ускладненням для закріплення.",
    "icon": "📘",
    "path": "programming/python/linear/python-lab-10.html",
    "type": "Практична робота",
    "section": "Програмування мовою Python",
    "group": "Лінійні алгоритми",
    "aliases": "",
    "target": false,
    "action": "Відкрити тренажер"
  },
  {
    "name": "Python Lab 4 — Тестування та розгалуження",
    "desc": "Тест із Python та три практичні задачі на лінійні алгоритми й розгалуження.",
    "icon": "🧠",
    "path": "programming/python/branching/python-lab4.html",
    "type": "Практична робота",
    "section": "Програмування мовою Python",
    "group": "Розгалуження",
    "aliases": "",
    "target": false,
    "action": "Відкрити тренажер"
  },
  {
    "name": "Python Lab 6 — Тестування та розгалуження",
    "desc": "Зимовий практикум із Python: тест із 12 запитань та п’ять новорічних задач із поступовим ускладненням на використання умовних конструкцій.",
    "icon": "❄️",
    "path": "programming/python/branching/python-lab-6.html",
    "type": "Практична робота",
    "section": "Програмування мовою Python",
    "group": "Розгалуження",
    "aliases": "",
    "target": false,
    "action": "Відкрити тренажер"
  },
  {
    "name": "Python Lab 7 — Розгалуження",
    "desc": "Зимовий практикум із Python: шість новорічних задач із поступовим ускладненням для закріплення умовних конструкцій та розгалужених алгоритмів.",
    "icon": "🎅",
    "path": "programming/python/branching/python-lab-7.html",
    "type": "Практична робота",
    "section": "Програмування мовою Python",
    "group": "Розгалуження",
    "aliases": "",
    "target": false,
    "action": "Відкрити тренажер"
  },
  {
    "name": "Python Lab — Розгалуження",
    "desc": "Практичний тренажер для роботи з умовними конструкціями if, elif та else. П’ять місій, підказки й автоматична перевірка.",
    "icon": "🔀",
    "path": "programming/python/branching/python-branching-10.html",
    "type": "Практична робота",
    "section": "Програмування мовою Python",
    "group": "Розгалуження",
    "aliases": "",
    "target": false,
    "action": "Відкрити тренажер"
  },
  {
    "name": "Цикл for з параметром",
    "desc": "Пояснення та візуалізація range(), покрокове виконання циклу, приклади, інтерактивні вправи та практичні завдання.",
    "icon": "🔁",
    "path": "programming/python/cycles-for/cykly-for.html",
    "type": "Теорія та вправи",
    "section": "Програмування мовою Python",
    "group": "Цикли з параметром (for)",
    "aliases": "",
    "target": false,
    "action": "Відкрити матеріал"
  },
  {
    "name": "Випадкові величини в Python",
    "desc": "Знайомство з модулем random, командами randint() і choice(), створення випадкових значень та їх використання в програмах.",
    "icon": "🎲",
    "path": "programming/python/random/random.html",
    "type": "Теорія та вправи",
    "section": "Програмування мовою Python",
    "group": "Випадкові величини та ігрові проєкти",
    "aliases": "",
    "target": false,
    "action": "Відкрити матеріал"
  },
  {
    "name": "Ігрова практика Python",
    "desc": "Практичні завдання у форматі ігор. Пенальті та космічна місія, використання модуля random і розгалужень у Python.",
    "icon": "🎮",
    "path": "programming/python/projects/python-games.html",
    "type": "Тренажер",
    "section": "Програмування мовою Python",
    "group": "Випадкові величини та ігрові проєкти",
    "aliases": "",
    "target": false,
    "action": "Відкрити ігри"
  },
  {
    "name": "«Різдвяна лотерея — Таємний Санта»",
    "desc": "Створити святкову програму, яка реєструє учасників, випадково розподіляє подарунки й бонуси, визначає побажання та результати різдвяної удачі.",
    "icon": "📘",
    "path": "programming/python/projects/christmas-lottery.html",
    "type": "Тренажер",
    "section": "Програмування мовою Python",
    "group": "Випадкові величини та ігрові проєкти",
    "aliases": "",
    "target": false,
    "action": "Відкрити тренажер"
  },
  {
    "name": "Графічний інтерфейс користувача",
    "desc": "Створення графічних програм за допомогою бібліотеки Tkinter. Робота з вікнами, написами, полями введення, кнопками та обробкою подій.",
    "icon": "🖥️",
    "path": "programming/tkinter/index.html",
    "type": "Розділ",
    "section": "Програмування мовою Python",
    "group": "Графічний інтерфейс Tkinter",
    "aliases": "",
    "target": false,
    "action": "Відкрити матеріали"
  },
  {
    "name": "1. Знайомство з графічним інтерфейсом. Бібліотека Tkinter",
    "desc": "Що таке графічний інтерфейс користувача, для чого він потрібний та як створити першу програму з використанням Tkinter.",
    "icon": "🪟",
    "path": "programming/tkinter/interface/gui-01.html",
    "type": "Теорія та вправи",
    "section": "Графічний інтерфейс Tkinter",
    "group": "Створення програм з графічним інтерфейсом (вікна та віджети)",
    "aliases": "",
    "target": false,
    "action": "Відкрити матеріал"
  },
  {
    "name": "2. Графічне полотно Canvas(). Створення графічних зображень",
    "desc": "Знайомство з графічним полотном Canvas(). Основи роботи з координатами та створення перших графічних зображень у Python.",
    "icon": "🎨",
    "path": "programming/tkinter/canvas/gui-02.html",
    "type": "Теорія та вправи",
    "section": "Графічний інтерфейс Tkinter",
    "group": "Canvas — створення зображень із графічних примітивів",
    "aliases": "",
    "target": false,
    "action": "Відкрити матеріал"
  },
  {
    "name": "3. Графічні примітиви. Створення зображень на Canvas",
    "desc": "Створення ліній, прямокутників, овалів, багатокутників і текстових написів. Побудова складних зображень із простих фігур.",
    "icon": "📐",
    "path": "programming/tkinter/canvas/gui-03.html",
    "type": "Теорія та вправи",
    "section": "Графічний інтерфейс Tkinter",
    "group": "Canvas — створення зображень із графічних примітивів",
    "aliases": "",
    "target": false,
    "action": "Відкрити матеріал"
  },
  {
    "name": "4. Практична робота. Самостійне створення графічних композицій на Canvas",
    "desc": "П'ять практичних завдань із графічними примітивами. Самостійне компонування фігур, добір координат, розмірів і кольорів. Створення власних малюнків на графічному полотні Canvas.",
    "icon": "🎨",
    "path": "programming/tkinter/canvas/gui-04.html",
    "type": "Практична робота",
    "section": "Графічний інтерфейс Tkinter",
    "group": "Canvas — створення зображень із графічних примітивів",
    "aliases": "",
    "target": false,
    "action": "Перейти до завдань"
  },
  {
    "name": "5. Тестування та практична робота",
    "desc": "Перевірка знань з Canvas(). Повторення основи роботи з координатами та створення графічних зображень у Python.",
    "icon": "🔤",
    "path": "programming/tkinter/canvas/gui-05.html",
    "type": "Практична робота",
    "section": "Графічний інтерфейс Tkinter",
    "group": "Canvas — створення зображень із графічних примітивів",
    "aliases": "",
    "target": false,
    "action": "Відкрити матеріал"
  },
  {
    "name": "6. Святковий практикум",
    "desc": "Створення ліній, прямокутників, овалів, багатокутників і текстових написів. Побудова складних зображень із простих фігур. За допомогою віджета Canvas()",
    "icon": "🔘",
    "path": "programming/tkinter/canvas/gui-06.html",
    "type": "Практична робота",
    "section": "Графічний інтерфейс Tkinter",
    "group": "Canvas — створення зображень із графічних примітивів",
    "aliases": "",
    "target": false,
    "action": "Відкрити матеріал"
  },
  {
    "name": "Аналіз даних та їх візуалізація",
    "desc": "Навчальний матеріал про дані та способи їх подання. Інформаційні одиниці, таблиці, діаграми, візуалізація та практичні завдання.",
    "icon": "📊",
    "path": "data-analysis/data.html",
    "type": "Теорія та вправи",
    "section": "Аналіз даних та їх візуалізація",
    "group": "Навчальні матеріали · 10 клас",
    "aliases": " Аналіз даних та їх візуалізація Навчальні теми 10 пілотні класи інформатики Аналіз даних, способи їх подання, побудова діаграм, одиниці вимірювання інформації та довжина двійкового коду.",
    "target": false,
    "action": "Відкрити матеріал"
  },
  {
    "name": "Штучний інтелект і суспільство",
    "desc": "Навчальна платформа курсу. Теоретичні матеріали, практичні завдання, дослідження можливостей ШІ та робота над навчальними проєктами.",
    "icon": "🧠",
    "path": "https://ai-mnp.fractal.partners/",
    "type": "Зовнішній ресурс",
    "section": "Штучний інтелект",
    "group": "Навчальний курс",
    "aliases": "",
    "target": true,
    "action": "Перейти до курсу"
  },
  {
    "name": "Інтерактив ші та суспільство",
    "desc": "Досліджуй можливості штучного інтелекту, експериментуй із сучасними інструментами, розвивай критичне мислення та створюй власні цифрові проєкти.",
    "icon": "📘",
    "path": "https://cynkalovskyilicey.github.io/ShI_ta_suspilstvo/index.html",
    "type": "Зовнішній ресурс",
    "section": "Штучний інтелект",
    "group": "Навчальний курс",
    "aliases": "",
    "target": false,
    "action": "Перейти до інтерактиву"
  },
  {
    "name": "Інформаційні моделі",
    "desc": "Поняття моделі, матеріальні та інформаційні моделі, форми подання інформаційних моделей та етапи їх створення.",
    "icon": "📚",
    "path": "pilot-10/models.html",
    "type": "Теорія та вправи",
    "section": "10 пілотні класи інформатики",
    "group": "Навчальні теми",
    "aliases": "",
    "target": false,
    "action": "Відкрити матеріал"
  },
  {
    "name": "Комп’ютерне моделювання",
    "desc": "Комп’ютерні моделі, їх складові, дослідження процесів і явищ, створення та аналіз моделей у табличному процесорі.",
    "icon": "💻",
    "path": "pilot-10/computer-modeling.html",
    "type": "Теорія та вправи",
    "section": "10 пілотні класи інформатики",
    "group": "Навчальні теми",
    "aliases": "",
    "target": false,
    "action": "Відкрити матеріал"
  },
  {
    "name": "10 пілотні класи інформатики",
    "desc": "Навчальні теми, тренажери та випадкове завдання",
    "icon": "10",
    "path": "pilot-10/index.html",
    "type": "Розділ",
    "section": "Додаткові матеріали",
    "group": "10 клас",
    "aliases": ""
  },
  {
    "name": "Від умови до програми",
    "desc": "Аналіз умови, побудова алгоритмів і складання програм Python",
    "icon": "🧩",
    "path": "algorithms/index.html",
    "type": "Тренажер",
    "section": "Додаткові матеріали",
    "group": "Алгоритми",
    "aliases": ""
  }
];
const query=document.getElementById("catalog-query"), type=document.getElementById("catalog-type"), clear=document.getElementById("catalog-clear"), results=document.getElementById("catalog-results"), list=document.getElementById("catalog-list"), status=document.getElementById("catalog-status"), sections=document.getElementById("catalog-sections");
if(!query||!type||!clear||!results||!list||!status||!sections)return;
const fold=s=>String(s||"").toLocaleLowerCase("uk").normalize("NFKC").replace(/[’ʼ‘`']/g,"").replace(/[-–—]/g," ").replace(/\s+/g," ").trim();
const root=new URL(document.body.dataset.root||"./",location.href);
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
const searchable=entries.map(e=>({...e,words:fold([e.name,e.desc,e.section,e.group,e.type,e.aliases,e.path].join(" "))}));
function render(){
 const terms=fold(query.value).split(" ").filter(Boolean), chosen=type.value, active=terms.length>0||!!chosen;
 results.hidden=!active;
 // Leave original activities in the DOM and preserve their state.
 sections.hidden=active;
 list.replaceChildren();
 if(!active){status.textContent="";return;}
 const hits=searchable.filter(e=>(!chosen||e.type===chosen)&&terms.every(t=>e.words.includes(t)));
 status.textContent=hits.length?"Знайдено матеріалів: "+hits.length:"Нічого не знайдено. Спробуйте іншу назву або тип матеріалу.";
 for(const e of hits){
  const card=el("article","resource-card"), top=el("div","card-top"), icon=el("span","resource-icon",e.icon), badge=el("span","type-badge",e.type);
  icon.setAttribute("aria-hidden","true");top.append(icon,badge);
  const link=el("a","resource-action",e.action||"Відкрити");link.href=new URL(e.path,root).href;
  if(e.target){link.target="_blank";link.rel="noopener noreferrer";}
  const arrow=el("span","","→");arrow.setAttribute("aria-hidden","true");link.append(arrow);
  card.append(top,el("p","result-group",e.section+" · "+e.group),el("h3","resource-title",e.name),el("p","resource-description",e.desc),link);
  list.append(card);
 }
}
query.addEventListener("input",render);type.addEventListener("change",render);
clear.addEventListener("click",()=>{query.value="";type.value="";render();query.focus();});
render();
})();
