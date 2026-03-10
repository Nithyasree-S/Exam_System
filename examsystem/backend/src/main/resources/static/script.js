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
    if (isNaN(marks) || marks <= 0) {
        alert("Maximum marks must be a valid positive number");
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

    try {
        let response;
        if (editId) {
            response = await fetch(`${API}/${editId}`, {
                method: "PUT",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(payload)
            });
            resetForm();
        } else {
            response = await fetch(API, {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(payload)
            });
        }
        
        if (!response.ok) {
            const error = await response.text();
            alert("Error: " + error);
            console.error("Server error:", error);
            return;
        }
        
        alert("Exam saved successfully!");
        resetForm();
        loadExams();
    } catch (error) {
        alert("Failed to save exam: " + error.message);
        console.error("Error saving exam:", error);
    }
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
    try {
        let subject = document.getElementById("searchSubject").value.trim();
        let status = document.getElementById("filterStatus").value;
        let url = API;
        const params = [];
        if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
        if (status) params.push(`status=${encodeURIComponent(status)}`);
        if (params.length) url += `?${params.join('&')}`;

        let res = await fetch(url);
        if (!res.ok) {
            throw new Error("Failed to load exams");
        }
        let data = await res.json();

        let html = "";
        if (data.length === 0) {
            html = "<p>No exams found. Add your first exam above!</p>";
        } else {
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
        }
        document.getElementById("examList").innerHTML = html;
    } catch (error) {
        console.error("Error loading exams:", error);
        document.getElementById("examList").innerHTML = "<p style='color:red;'>Error loading exams. Make sure the backend is running at " + API + "</p>";
    }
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
