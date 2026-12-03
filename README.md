# Wheelhouse Bikes API

A small bike rental app for the Sigmaschool Debug Lab: **Railway logging and testing with API requests**.
Things are wrong in it. You find out why by testing the backend first.

```
wheelhouse_bikes_api/
├── backend/            Express API + PostgreSQL
│   └── src/
│       ├── server.js   starts the API
│       ├── db.js       connects to the database
│       ├── init.js     creates the tables and sample data
│       └── routes/     bikes.js, rentals.js
├── frontend/           React website (Home, Rent, Receipt)
└── API_REQUESTS.md     the requests to test
```

The database is on **Supabase**. You run the API on **your computer** and test it with **Postman**.
Bugs 1 and 2 show up there. Bug 3 only shows up after you deploy to **Railway**.

## Set up (do this in order)

### 1. Fork and clone
Fork the repo on GitHub, copy the **HTTPS** link from the **Code** button, then in a terminal:
```
git clone PASTE-LINK
cd wheelhouse-bikes-api-starter
code .
```

### 2. Supabase: make the database
1. Sign in at supabase.com and click **New project**.
2. Name it `wheelhouse-bikes`. Make a **database password** with letters and numbers only (no symbols) and save it.
3. Click the **Region** dropdown and pick the one closest to you (Southeast Asia (Singapore) for Malaysia), then click **Create new project**. Wait until it is ready.
4. Click **Connect** at the top. In the **Direct** tab, under **Connection Method**, choose **Session pooler**. Leave Type as **URI** and copy the connection string.
5. Replace `[YOUR-DATABASE-PASSWORD]` in it (with the square brackets) with your database password.
Leave **Connect GitHub** empty and the **Data access** boxes as they are.

Use a **new** Supabase project. If the project already has tables called `bikes` or `rentals`, the app will not recreate them.

**Free plan full?** Supabase allows 2 active free projects. If you already have 2, pause one you are not using right now (do not delete it). A paused project stops working until you resume it.

### 3. Run the API on your computer
In the VS Code terminal (Git Bash):
```
cd backend
npm i
cp .env.example .env
```
Open the new `backend/.env` file (in the backend folder, next to `package.json`). Replace the `DATABASE_URL` line with your Supabase string. Leave the other lines as they are. Save it.

Then start the API:
```
npm run dev
```
You should see `Database ready` and `API listening on port 3000`. Keep this terminal open: it prints a line for every request, and every error with the file and the line. `npm run dev` restarts the API every time you save a file.

### 4. Postman: send the requests
In Postman, if a purple "Investigate server-side error" banner appears, click **Decline**. Do not use **Diagnose**, because the debugging is your job.
Click **Import** and choose `Wheelhouse_Bikes.postman_collection.json`. The `base_url` variable is already `http://localhost:3000`. Send **API is up** first. The requests are listed in `API_REQUESTS.md`.

## The debugging order

1. Test the **API**: send the request in Postman. Read the status code and the body.
2. Check the **database**: in Supabase open **Table Editor** and look at the real tables and rows.
3. Read the **terminal** where the API runs. Errors name the file and the line.
4. Only then look at the website.

## Fix and check (Bugs 1 and 2)

1. Fix the file in VS Code and save it. If VS Code reformats the whole file when you save (quotes, semicolons), turn off **Format On Save** in Settings.
2. The API restarts by itself. Send the request in Postman again.
3. Check the Table Editor if the data is involved.

No push is needed for these two.

## Deploy to Railway (Bug 3)

When Bugs 1 and 2 are fixed, save your work to GitHub, then deploy:
```
git add .
git commit -m "Fix bugs 1 and 2"
git push
```
1. On railway.com click **New project** > **GitHub Repository** and pick your fork. If it is not listed, click **Configure GitHub App**, give Railway access to the repo, then **Refresh**. The first build **fails**. That is expected, because the API is inside `backend/`.
   **Cannot create a new Railway project?** Open a project you already have, click **New** > **GitHub Repository** there, pick your fork, then continue from step 2.
2. Click the service > **Settings** > **Root Directory** and type `/backend`.
3. Open the **Variables** tab and add `DATABASE_URL` with your Supabase string.
4. Click **Deploy** in the **Apply changes** banner. Railway keeps every change on hold until you click it.
5. Open **Deployments** > **View logs** > **Deploy Logs**. You should see `Database ready` and `API listening on port 8080`.
6. **Settings** > **Networking** > **Generate Domain**. Type the port from your logs (8080).
7. In Postman, change `base_url` to your Railway domain (no slash at the end). Send the requests again.

Compare what you get on Railway with what you got on your computer. Read the **Deploy Logs** to find out why.
If you change anything in Railway Variables, click **Deploy** again.

## The website (optional, after the backend works)

Keep the API running on your computer, then in a new terminal:
```
cd frontend
npm i
npm run dev
```
Open the link it prints. The website talks to `http://localhost:3000` by default, so you do not need a `.env` file.
