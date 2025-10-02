# How to run:
Clone both repos: backend and frontend and put them in the same direcroty
do the same with the file docker-compose.yml.
Your directory structure should look like this:
project-folder
    |- backend
    |- frontend
    |- docker-compose.yml

Then run:
```shell
docker compose up -d --build
docker-compose exec backend npx prisma migrate
docker-compose exec backend npx prisma db seed
```
