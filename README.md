# Task API

A small REST API for managing tasks, built with Node.js and Express. It supports creating, reading, updating, and deleting tasks, and includes interactive Swagger UI documentation.

Tasks are stored in memory, so the list resets to three example tasks whenever the server restarts.

## Run it

You need [Node.js](https://nodejs.org/) 18 or later.

```
npm ci
npm start
```

The server runs at http://localhost:3000 and the API docs are at http://localhost:3000/docs.

If port 3000 is already in use, set `PORT` first. In PowerShell:

```powershell
$env:PORT = '3030'
npm start
```

If PowerShell blocks `npm`, use `npm.cmd` instead.

## Endpoints

| Method | Path | Description | Success | Errors |
| --- | --- | --- | --- | --- |
| GET | `/` | API name, version, and endpoints | 200 | |
| GET | `/health` | Health check | 200 | |
| GET | `/tasks` | List all tasks | 200 | |
| GET | `/tasks/:id` | Get one task | 200 | 404 |
| POST | `/tasks` | Create a task | 201 | 400 |
| PUT | `/tasks/:id` | Update a task's title, done, or both | 200 | 400, 404 |
| DELETE | `/tasks/:id` | Delete a task (empty response body) | 204 | 404 |
| GET | `/docs` | Swagger UI | 200 | |

A task has a numeric `id`, a text `title`, and a boolean `done`. `title` is required when creating a task and can't be blank; `done` defaults to `false`. Errors are returned as JSON, for example `{"error":"Task 99 not found"}`.

## Example request

```
curl -i http://localhost:3030/tasks/1
```

```
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 53
ETag: W/"35-tLEGmZct1Qe6Hmw0+g3xbkvhoPQ"
Date: Thu, 17 Dec 2026 11:33:35 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"id":1,"title":"Read the Express guide","done":true}
```

In PowerShell, use `curl.exe` instead of `curl`.

## Swagger UI

![Swagger UI listing the Task API endpoints](swagger-ui.png)
