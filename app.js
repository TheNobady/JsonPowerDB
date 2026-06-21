/* ============================================================
   Project Management Form  —  JsonPowerDB (JPDB)
   ------------------------------------------------------------
   Database     : COLLEGE-DB
   Relation     : PROJECT-TABLE
   Primary key  : Project-ID
   ============================================================ */


const CONNECTION_TOKEN = "90935121|-31949241115724632|90903720";

const DB_NAME  = "COLLEGE-DB";
const REL_NAME = "PROJECT-TABLE";

const IML = "/api/iml";   // Index Manipulation Language -> PUT / UPDATE
const IRL = "/api/irl";   // Index Retrieval  Language  -> GET_BY_KEY


$.ajaxSetup({ async: false });

/* Maps each JPDB column name -> its input element id. */
const FIELDS = {
    "Project-ID":      "projectId",
    "Project-Name":    "projectName",
    "Assigned-To":     "assignedTo",
    "Assignment-Date": "assignmentDate",
    "Deadline":        "deadline"
};

/* Editable fields (everything except the primary key). */
const EDITABLE = ["projectName", "assignedTo", "assignmentDate", "deadline"];

/* Record number of the row currently loaded — required for UPDATE. */
let currentRecNo = null;

/* ---------- tiny DOM helpers ---------- */
function el(id)        { return document.getElementById(id); }
function enable(id)    { el(id).disabled = false; }
function disable(id)   { el(id).disabled = true; }
function setVal(id, v) { el(id).value = (v === undefined || v === null) ? "" : v; }
function getVal(id)    { return el(id).value.trim(); }

function showMessage(text, ok) {
    const box = el("messageArea");
    box.className = "alert " + (ok ? "alert-success" : "alert-danger");
    box.textContent = text;
    box.style.display = "block";
}
function clearMessage() {
    const box = el("messageArea");
    box.style.display = "none";
    box.textContent = "";
}


function resetForm() {
    currentRecNo = null;
    clearMessage();

    Object.values(FIELDS).forEach(id => setVal(id, ""));   // clear all fields

    enable("projectId");
    EDITABLE.forEach(disable);

    ["saveBtn", "updateBtn", "resetBtn"].forEach(disable);

    el("projectId").focus();
}


function checkProjectId() {
    
    if (el("projectId").disabled) { return; }

    const id = getVal("projectId");
    if (id === "") { return; }            // nothing entered yet

    const keyObjStr = JSON.stringify({ "Project-ID": id });
    const request   = createGET_BY_KEYRequest(CONNECTION_TOKEN, DB_NAME, REL_NAME, keyObjStr);
    const response  = executeCommand(request, IRL);

    if (response && response.status === 200) {
        loadFoundRecord(response);        // -> STATE 2 (update)
    } else {
        enableInsertMode();               // -> STATE 1 (insert)
    }
}


function enableInsertMode() {
    disable("projectId");                 // lock key once it's been checked
    EDITABLE.forEach(id => { enable(id); setVal(id, ""); });

    enable("saveBtn");
    disable("updateBtn");
    enable("resetBtn");

    el("projectName").focus();
    showMessage("New Project ID. Fill in the details and click Save.", true);
}


function loadFoundRecord(response) {
    let data = response.data;
    if (typeof data === "string") { data = JSON.parse(data); }

    const record = data.record ? data.record : data;
    let recNo    = (data.rec_no !== undefined) ? data.rec_no : record.rec_no;
    if (Array.isArray(recNo)) { recNo = recNo[0]; }
    currentRecNo = recNo;

    Object.keys(FIELDS).forEach(col => setVal(FIELDS[col], record[col]));

    disable("projectId");                 // key stays locked
    EDITABLE.forEach(enable);

    disable("saveBtn");
    enable("updateBtn");
    enable("resetBtn");

    el("projectName").focus();
    showMessage("Existing project loaded. Edit the fields and click Update.", true);
}

/* ---------- validation: no empty fields ---------- */
function isFormValid() {
    const hasEmpty = Object.values(FIELDS).some(id => getVal(id) === "");
    if (hasEmpty) {
        showMessage("All fields are required. Please complete every field.", false);
        return false;
    }
    return true;
}


function gatherFormData() {
    const obj = {};
    Object.keys(FIELDS).forEach(col => obj[col] = getVal(FIELDS[col]));
    return JSON.stringify(obj);
}


function saveData() {
    if (!isFormValid()) { return; }

    const jsonStr  = gatherFormData();
    const request  = createPUTRequest(CONNECTION_TOKEN, jsonStr, DB_NAME, REL_NAME);
    const response = executeCommand(request, IML);

    if (response && response.status === 200) {
        showMessage("Project saved successfully.", true);
        setTimeout(resetForm, 1200);      // brief confirmation, then STATE 0
    } else {
        showMessage("Save failed: " + (response ? response.message : "no response"), false);
    }
}

function updateData() {
    if (!isFormValid()) { return; }
    if (currentRecNo === null) {
        showMessage("No record loaded to update.", false);
        return;
    }

    const jsonStr  = gatherFormData();
    const request  = createUPDATERecordRequest(CONNECTION_TOKEN, jsonStr, DB_NAME, REL_NAME, currentRecNo);
    const response = executeCommand(request, IML);

    if (response && response.status === 200) {
        showMessage("Project updated successfully.", true);
        setTimeout(resetForm, 1200);      // brief confirmation, then STATE 0
    } else {
        showMessage("Update failed: " + (response ? response.message : "no response"), false);
    }
}

/* ---------- wire everything up on page load ---------- */
window.onload = function () {
    resetForm();                          // start in STATE 0

    el("projectId").addEventListener("blur", checkProjectId);
    el("saveBtn").addEventListener("click", saveData);
    el("updateBtn").addEventListener("click", updateData);
    el("resetBtn").addEventListener("click", resetForm);

    // Pressing Enter inside the Project-ID box also runs the check.
    el("projectId").addEventListener("keydown", function (e) {
        if (e.key === "Enter") { e.preventDefault(); checkProjectId(); }
    });
};
