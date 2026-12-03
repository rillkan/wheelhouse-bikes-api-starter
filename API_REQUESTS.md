# API requests to test

Test the backend first, before you open the website.
Use **Postman**. `BASE` is `http://localhost:3000` while the API runs on your computer. For Bug 3, use your Railway domain instead.

**Quick start:** in Postman click **Import** and choose `Wheelhouse_Bikes.postman_collection.json`. Open the collection's **Variables** tab and `base_url` is already `http://localhost:3000`. For Bug 3, change it to your Railway domain (no slash at the end). The 4 requests are ready to send.

**Or make each request by hand:** click **New > HTTP**, pick the method, paste the URL, and for the POST open **Body > raw > JSON** and paste the body.

| Request | URL | Body (JSON) |
|---|---|---|
| GET | `BASE/` | none |
| GET | `BASE/bikes` | none |
| POST | `BASE/rentals` | `{ "userId": 7, "bikeId": 1, "hours": 2 }` |
| GET | `BASE/rentals/1/receipt` | none |

For the POST request, choose **Body > raw** and set the type to **JSON**. Postman adds the `Content-Type: application/json` header for you.

## The same requests in curl

```
curl BASE/bikes
curl -X POST BASE/rentals -H "Content-Type: application/json" -d '{"userId":7,"bikeId":1,"hours":2}'
curl BASE/rentals/1/receipt
```

## What to read in every response

1. The **status code**: 200 or 201 is OK, 400 or 404 is a request problem, 500 is a crash on the server.
2. The **body**: are the values the ones you expect?
3. The **logs**: the terminal where the API runs (or the Railway Deploy Logs after you deploy). Every request prints one line, and every crash prints the error and the file and line.
