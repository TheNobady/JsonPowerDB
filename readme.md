# Project Management Form — JsonPowerDB

> A lightweight, serverless CRUD web form that stores project records in JsonPowerDB, built with HTML, Bootstrap, jQuery, and the JPDB REST API — no server-side code.

![Dashboard](screenshots/Dashboard.png)
![UI](screenshots/UI.png)
![Database](screenshots/Database.png)


A single-page application that manages project records — create new projects and update existing ones — directly against a JsonPowerDB instance. The entire CRUD flow runs from the browser using the official `jpdb-commons.js` helpers, with no backend and no database installation. Built as a micro-project for the Login2Xplore JsonPowerDB program.

## Table of Contents

- [Description](#description)
- [Benefits of using JsonPowerDB](#benefits-of-using-jsonpowerdb)
- [Scope of Functionalities](#scope-of-functionalities)
- [Examples of Use](#examples-of-use)
- [Illustrations](#illustrations)
- [Project Status](#project-status)
- [Release History](#release-history)
- [Sources](#sources)
- [Other Information](#other-information)
- [Author](#author)

## Description

The **Project Management Form** stores and edits project records in the `PROJECT-TABLE` relation of the `COLLEGE-DB` database, using `Project-ID` as the primary key. It demonstrates a complete create-and-update workflow against JsonPowerDB using only front-end technologies.

| Field | JPDB column | Type |
|---|---|---|
| Project ID *(primary key)* | `Project-ID` | text |
| Project Name | `Project-Name` | text |
| Assigned To | `Assigned-To` | text |
| Assignment Date | `Assignment-Date` | date |
| Deadline | `Deadline` | date |

The interface is a three-state machine driven by the primary key:

1. **Initial / Reset** — only the Project-ID field is enabled and focused; every other field and all three buttons are disabled.
2. **New ID** (not in the database) — the key locks, the remaining fields open, and **Save** + **Reset** are enabled. Saving performs a `PUT`.
3. **Existing ID** (found) — the matching record loads into the form, the key stays locked, and **Update** + **Reset** are enabled. Updating performs an `UPDATE` on the record number returned by the lookup.

Empty fields are rejected before any Save or Update.

**Built with:** HTML5, Bootstrap 5.3, jQuery 3.7, and the JsonPowerDB REST API via `jpdb-commons.js` 0.0.4.

## Benefits of using JsonPowerDB

- **High developer productivity** — ready-to-use REST APIs let you build complete applications with only front-end skills (HTML, CSS, JavaScript), which cuts development time significantly.
- **Little to no server-side code** — all CRUD operations happen through API calls, so there is no separate backend to write or database engine to install and manage.
- **Easy to learn and maintain** — a single, consistent, JSON-based API surface; schema-free relations keep iteration and changes fast.
- **Multi-model in one DBMS** — document, key-value, and relational modes coexist in the same database, so one store covers a range of needs.
- **High performance and real-time** — built on the PowerIndeX indexing engine for fast, low-latency CRUD operations.
- **Language and platform agnostic** — being REST/HTTP based, it works with any language or framework that can make HTTP requests.
- **Secure access** — every request is authenticated with a connection token.
- **Pluggable APIs** — custom APIs can be developed and plugged into any JPDB instance.
- **Free to get started** — available through a free shared cloud instance and freemium downloadable tiers.

## Scope of Functionalities

- Look up a project by its primary key (`GET_BY_KEY`) and automatically branch into insert or update mode.
- Create a new project record (`PUT`).
- Update an existing project record by record number (`UPDATE`).
- Reset the form to its initial state at any time.
- Validate that no field is left empty before saving or updating.
- Manage button and field enable/disable states automatically across all three modes.
- Display clear success and error feedback for every operation.

## Examples of Use

**Setup**

1. Get a connection token from the JPDB dashboard: `Tools → Tokens → connection-token` (or **Generate Connection_Token**).
2. Paste it into the constant near the top of `app.js`:
   ```js
   const CONNECTION_TOKEN = "PASTE_YOUR_CONNECTION_TOKEN_HERE";
   ```
3. Open `index.html` in a browser. No build step or local server is required.

**Adding a new project**

1. Type a Project ID that is not yet in the database and press `Tab` or `Enter`.
2. The remaining fields unlock and **Save** becomes active.
3. Fill in every field and click **Save**. The record is stored and the form resets.

**Updating an existing project**

1. Type a Project ID that already exists and press `Tab` or `Enter`.
2. The stored record loads into the form and **Update** becomes active.
3. Edit any field and click **Update**. The record is updated and the form resets.

**API operations used**

| Action | Helper | Endpoint | Command |
|---|---|---|---|
| Look up by key | `createGET_BY_KEYRequest()` | `/api/irl` | `GET_BY_KEY` |
| Insert | `createPUTRequest()` | `/api/iml` | `PUT` |
| Update | `createUPDATERecordRequest()` | `/api/iml` | `UPDATE` |


## Project Status

Complete and functional. The core requirements (insert, update, primary-key driven state machine, validation) are implemented. Possible future enhancements include record deletion (`REMOVE`), listing all projects (`GET_ALL`), and field-level format validation for dates.

## Release History

> Update the versions and dates to match your own GitHub releases.

- **0.1.0** — Initial release
    - Project Management form with Save, Update, and Reset controls
    - JsonPowerDB CRUD wired up via `GET_BY_KEY`, `PUT`, and `UPDATE`
    - Three-state button/field logic driven by the primary key
    - Empty-field validation and success/error messaging

## Sources

- JsonPowerDB — https://login2explore.com/jpdb/
- JsonPowerDB documentation — https://login2explore.com/jpdb/docs.html
- `jpdb-commons.js` library — https://login2explore.com/jpdb/resources/js/0.0.4/jpdb-commons.js
- Bootstrap — https://getbootstrap.com/
- jQuery — https://jquery.com/

## Other Information

**Dependencies (loaded via CDN, no install needed)**

- Bootstrap 5.3
- jQuery 3.7 (required by `jpdb-commons.js`)
- JsonPowerDB `jpdb-commons.js` 0.0.4

**Synchronous AJAX**

`jpdb-commons`' `executeCommand()` returns its response immediately, but jQuery's `$.post` is asynchronous by default. `app.js` therefore sets `$.ajaxSetup({ async: false })` once at startup so the helpers return the response correctly.

**Deployment note (mixed content)**

The JPDB shared instance is served over **plain HTTP** (`http://api.login2explore.com:5577`). Browsers block HTTP requests made from an HTTPS page, so:

- Opening `index.html` locally or via `http://localhost` works fine.
- Hosting on **GitHub Pages / Netlify (HTTPS)** will block the API calls and the form will appear unresponsive.

For a live demo, serve the page over HTTP or run it locally.

## Author

**Ojas** — GitHub [@TheNobady](https://github.com/TheNobady)

Project Link: `https://github.com/TheNobady/JsonPowerDB`
