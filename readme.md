# Project Management Form — JsonPowerDB

A single-page CRUD form built with **HTML, Bootstrap 5, jQuery, and the JsonPowerDB (JPDB) REST API**. It stores project records in the `PROJECT-TABLE` relation of the `COLLEGE-DB` database, using `Project-ID` as the primary key.

This is a micro-project for the Login2Xplore JsonPowerDB assignment.

## What it does

| Field | JPDB column | Type |
|---|---|---|
| Project ID *(primary key)* | `Project-ID` | text |
| Project Name | `Project-Name` | text |
| Assigned To | `Assigned-To` | text |
| Assignment Date | `Assignment-Date` | date |
| Deadline | `Deadline` | date |

The form is a three-state machine driven by the primary key:

1. **Initial / Reset** — only the Project-ID field is enabled and focused; all other fields and all three buttons are disabled.
2. **New ID entered** (not in DB) — Project-ID locks, the other fields open, and **Save** + **Reset** enable. Saving runs a `PUT`.
3. **Existing ID entered** (found in DB) — the record loads into the form, Project-ID stays locked, and **Update** + **Reset** enable. Updating runs an `UPDATE` on the record number returned by the lookup.

Empty fields are rejected before any Save or Update.

## Setup

1. **Get a connection token** from the JPDB dashboard:
   `Tools → Tokens → connection-token` (or **Generate Connection_Token**).
2. Open `app.js` and paste it into the constant near the top:
   ```js
   const CONNECTION_TOKEN = "PASTE_YOUR_CONNECTION_TOKEN_HERE";
   ```
3. Open `index.html` in your browser. That's it — no build step, no server required.

## How it works (API)

All requests are built with the official `jpdb-commons.js` helpers and sent through `executeCommand(request, endpoint)`:

| Action | Helper | Endpoint | Command |
|---|---|---|---|
| Look up by key | `createGET_BY_KEYRequest()` | `/api/irl` | `GET_BY_KEY` |
| Insert | `createPUTRequest()` | `/api/iml` | `PUT` |
| Update | `createUPDATERecordRequest()` | `/api/iml` | `UPDATE` |

`GET_BY_KEY` works on the indexed primary key and returns the record plus its `rec_no`; that record number is what `UPDATE` uses to target the row.

> **Note:** `executeCommand()` relies on synchronous AJAX, so `app.js` sets `$.ajaxSetup({ async: false })` once at startup. Without it the helper returns before the response arrives.

## Deployment note (important)

The JPDB shared instance is served over **plain HTTP** (`http://api.login2explore.com:5577`). Browsers block HTTP requests made from an HTTPS page (mixed content). So:

- Opening `index.html` locally (or via `http://localhost`) works fine.
- Hosting on **GitHub Pages / Netlify (HTTPS)** will block the API calls and the form will appear unresponsive.

For a live demo, serve over HTTP or run locally.

## Tech stack

- Bootstrap 5.3 (CDN)
- jQuery 3.7 (CDN — required by `jpdb-commons.js`)
- JsonPowerDB `jpdb-commons.js` 0.0.4 (CDN)

## Files

```
index.html   — form markup + styling
app.js       — JPDB logic and the state machine
read.md    — this file
```


