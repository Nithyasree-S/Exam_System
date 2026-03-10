const API = "http://localhost:8080/exams";
let editId = null; // current exam being edited


async function saveExam() {
    const subject = document.getElementById("subject").value.trim();
    const date = document.getElementById("date").value.trim();
    const duration = parseInt(document.getElementById("duration").value) || 0;
    const marks = parseInt(document.getElementById("marks").value);
    const passing = parseInt(document.getElementById("passing").value) || 0;
    const status = document.getElementById("status").value;

    if (!subject) {
        alert("Subject is required");
        return;
    }
    if (!date) {
        alert("Exam date is required");
        return;
    }
    if (isNaN(marks)) {
        alert("Maximum marks must be provided");
        return;
    }

    const payload = {
        subjectName: subject,
        examDate: date,
        duration: duration,
        maxMarks: marks,
        passingMarks: passing,
        status: status
    };

    if (editId) {
        await fetch(`${API}/${editId}`, {
            method: "PUT",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(payload)
        });
        resetForm();
    } else {
        await fetch(API, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(payload)
        });
    }

    loadExams();
}

function resetForm() {
    editId = null;
    document.getElementById("subject").value = "";
    document.getElementById("date").value = "";
    document.getElementById("duration").value = "";
    document.getElementById("marks").value = "";
    document.getElementById("passing").value = "";
    document.getElementById("status").value = "Scheduled";
    document.getElementById("saveButton").textContent = "Add Exam";
    document.getElementById("resetButton").style.display = "none";
}

async function loadExams() {
    let subject = document.getElementById("searchSubject").value.trim();
    let status = document.getElementById("filterStatus").value;
    let url = API;
    const params = [];
    if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
    if (status) params.push(`status=${encodeURIComponent(status)}`);
    if (params.length) url += `?${params.join('&')}`;

    let res = await fetch(url);
    let data = await res.json();

    let html = "";
    data.forEach(e => {
        html += `
<div class="${e.status=='Completed'?'completed':''}">
<strong>${e.subjectName}</strong> - ${e.examDate} - ${e.maxMarks} marks - Duration: ${e.duration}m - Passing: ${e.passingMarks} - Status: ${e.status}
<br>
<small>Created: ${e.createdDateTime || ''}</small>
<br>
<button onclick="editExam(${e.examId})">Edit</button>
<button onclick="deleteExam(${e.examId})">Delete</button>
</div>
`;
    });
    document.getElementById("examList").innerHTML = html;
}

async function deleteExam(id) {
    if (!confirm('Delete this exam?')) return;
    await fetch(API + "/" + id, { method: "DELETE" });
    loadExams();
}

function editExam(id) {
    fetch(`${API}/${id}`)
        .then(res => res.json())
        .then(e => {
            editId = id;
            document.getElementById("subject").value = e.subjectName;
            document.getElementById("date").value = e.examDate;
            document.getElementById("duration").value = e.duration;
            document.getElementById("marks").value = e.maxMarks;
            document.getElementById("passing").value = e.passingMarks;
            document.getElementById("status").value = e.status;
            document.getElementById("saveButton").textContent = "Update Exam";
            document.getElementById("resetButton").style.display = "inline";
        });
}

loadExams();