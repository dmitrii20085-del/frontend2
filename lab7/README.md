# Лабораторная работа №7. Строгая типизация

[Задание](../Файлы%20работ/Лабораторная%20работа%207.pdf) · [Результаты проверки](verification.log)

В [модели](finance-tracker/src/entities/transaction/model/index.ts) интерфейс Transaction описывает строку данных. Omit исключает id из формы, Pick оставляет для расчёта сумму и категорию, Record связывает категории с цветами. В [форме](finance-tracker/src/features/create-transaction/TransactionForm.tsx) FormProps расширяет PendingProps через extends. В [истории](finance-tracker/src/widgets/transaction-history/TransactionHistory.tsx) HistoryProps объединяет типы через &. Для содержимого используется ReactNode, для кнопки — ComponentProps. Поле суммы остаётся строкой до проверки parseAmount.

В [API операций](finance-tracker/src/entities/transaction/api/index.ts) данные поступают как unknown. Обобщённая функция parseList проверяет элементы с помощью предиката и возвращает типизированный массив. Хук различает варианты действия по kind. Страница разбирает pending, error и success. Конфигурация включает strict, noUncheckedIndexedAccess и noUnusedLocals.

Для демонстрации подставьте в Draft строку `amount: '100'`. Компилятор укажет на несовместимость string и number. Верните число и выполните `npm run typecheck`. Список и аналитика доступны на `/` и `/analytics`.

## Запуск

Используйте Node.js 24 LTS или 26 и npm. Команды выполняются из каталога этой работы.


```sh
cd finance-tracker
npm ci
npm run typecheck
npm test
npm run build
npm run dev
```

Откройте локальный адрес из вывода Vite.

## Структура проекта

[Маршруты](finance-tracker/src/app/router.tsx) связывают страницы из pages. В app/providers подключены роутер и кеш запросов. Виджеты показывают баланс и историю, features отвечает за действия пользователя. В [entities/transaction](finance-tracker/src/entities/transaction) разделены запросы, модель и компоненты операций. Общий HTTP-клиент, утилиты, кнопки и стили находятся в shared.

[Журнал проверок](verification.log).
