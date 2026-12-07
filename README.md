# Mini E-commerce (Microservices)

4 services: User (4004), Product (4001, Redis cache), Order (4002), Notification (4003, Kafka consumer).
Flow: route -> controller -> service -> model -> MySQL.
OOP: services mein sirf public, private (#) aur static. Kafka aur Redis files mein sirf functions.

## 1. Pehli baar setup

MySQL Workbench mein:
```sql
CREATE DATABASE user_db;
CREATE DATABASE product_db;
CREATE DATABASE order_db;
```

Docker (Kafka pehle se chal raha ho to skip):
```bash
docker run -d --name kafka -p 9092:9092 apache/kafka:3.7.2
docker run -d --name redis -p 6379:6379 redis
```

user-service, product-service aur order-service ki `.env` mein `DB_PASSWORD=your_mysql_password`
ko apne MySQL password se badlo (DB_USER root nahi hai to wo bhi).

Packages install (is folder se):
```bash
for d in user-service product-service order-service notification-service; do (cd $d && npm install); done
```

## 2. Chalao (4 alag terminal tabs)
```bash
cd user-service && npm run dev
cd product-service && npm run dev
cd notification-service && npm run dev
cd order-service && npm run dev
```

## 3. Test (5vi tab)
```bash
curl -X POST http://localhost:4004/users -H "Content-Type: application/json" -d '{"name":"Rahul","email":"rahul@test.com"}'

curl -X POST http://localhost:4001/products -H "Content-Type: application/json" -d '{"name":"Phone Cover","price":499,"title":"Silicone back cover"}'

# 2 baar chalao: pehli baar CACHE MISS, doosri baar CACHE HIT
curl http://localhost:4001/products
curl http://localhost:4001/products

# order do -> Notification terminal mein EMAIL dikhega
curl -X POST http://localhost:4002/orders -H "Content-Type: application/json" -d '{"userId":1,"productId":1,"quantity":2}'
curl http://localhost:4002/orders/1
```

## 4. Redis check
```bash
docker exec -it redis redis-cli ping                 # PONG
docker exec -it redis redis-cli keys '*'
docker exec -it redis redis-cli get products:all
docker exec -it redis redis-cli ttl products:all     # -2 = key nahi hai
docker exec -it redis redis-cli del products:all
docker exec -it redis redis-cli monitor              # Ctrl+C se band
```

## Start radis kafka
```bash
docker start kafka redis
docker ps
```
```bash
curl -X POST http://localhost:4004/users -H "Content-Type: application/json" -d '{"name":"Rahul","email":"rahul@test.com"}'

curl -X POST http://localhost:4001/products -H "Content-Type: application/json" -d '{"name":"Phone Cover","price":499,"title":"Silicone back cover"}'

curl -X POST http://localhost:4002/orders -H "Content-Type: application/json" -d '{"userId":1,"productId":1,"quantity":2}'

### npm install ek sath sabhi me
for d in user-service product-service order-service notification-service; do (cd $d && npm install); done
```