# RentalCar

Фронтенд частина вебзастосунку для компанії **RentalCar**, яка займається орендою автомобілів. Користувач може переглянути каталог авто, відфільтрувати його, відкрити сторінку окремого автомобіля й залишити заявку на оренду.

**Демо:** https://rental-car-eta-ten.vercel.app/

## Основні функції

- **Головна сторінка** з hero-секцією та кнопкою **View Catalog**, яка веде в каталог.
- **Каталог автомобілів**:
  - список авто;
  - фільтрація за брендом, ціною за годину та пробігом (від / до);
  - пагінація у форматі **Load more** з урахуванням активних фільтрів;
  - стани завантаження та «No cars found».
- **Сторінка автомобіля**:
  - фото, опис, умови оренди, характеристики та опції;
  - форма оренди з валідацією;
  - відправка заявки і нотифікація про успішну оренду.

## Технології

- [Next.js](https://nextjs.org/) (App Router) + TypeScript
- [TanStack Query](https://tanstack.com/query)
- [Axios](https://axios-http.com/)
- [Formik](https://formik.org/) + [Yup](https://github.com/jquense/yup)
- [React Hot Toast](https://react-hot-toast.com/)
- [React Icons](https://react-icons.github.io/react-icons/)
- CSS Modules

Бекенд: [car-rental-api.goit.study](https://car-rental-api.goit.study/api-docs/)

## Встановлення та запуск

Потрібен Node.js 20 або новіший.

```bash
git clone https://github.com/Ddmlnk/rental-car.git
cd rental-car
npm install
npm run dev
```

Після запуску відкрий [http://localhost:3000]

Інші команди:

```bash
npm run build   # production-збірка
npm run start   # запуск production-збірки
npm run lint    # перевірка ESLint
```

## Використання

1. На головній сторінці натисни **View Catalog**.
2. У каталозі обери бренд, ціну та/або пробіг і натисни **Search**.
3. Натисни **Load more**, щоб довантажити ще авто.
4. Натисни **Read more** на картці. Сторінка авто відкриється в новій вкладці.
5. Заповни форму **Book your car now** і натисни **Send**.

## Структура проєкту

```
src/
├── app/            # сторінки (App Router): /, /catalog, /catalog/[carId]
├── components/     # UI-компоненти
├── services/       # запити до API
└── types/          # TypeScript-типи
```

## Автор

**Дмитро Миленький**

- GitHub: [@Ddmlnk](https://github.com/Ddmlnk)
