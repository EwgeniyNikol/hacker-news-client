Hacker News клиент

Приложение для чтения новостей с Hacker News.

Как запустить:

1. npm install
2. npm start

Сборка:

npm run build

Docker:

docker build -t hacker-news .
docker run -p 3000:80 hacker-news

Что делает:
- Показывает 100 новостей
- Обновляется каждую минуту
- Дерево комментариев
- Загрузка по клику

