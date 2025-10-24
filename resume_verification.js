// Open/Close Upload Form
function openForm() {
    document.getElementById("uploadForm").style.display = "block";
}

function closeForm() {
    document.getElementById("uploadForm").style.display = "none";
}

// Fetch and display uploaded documents from the database
function loadDocuments() {
    fetch("fetch_documents.php")
        .then(response => response.json())
        .then(data => {
            console.log("Fetched documents:", data); // ✅ Debug line
            let table = document.getElementById("documentTable");
            table.innerHTML = "";

            data.forEach(doc => {
                console.log("Resume path:", doc.resume); // ✅ Debug each row
                const resumePath = doc.resume ? `uploads/${doc.resume}` : "#";

                let row = `
                    <tr>
                        <td>${doc.full_name || "N/A"}</td>
                        <td><a href="${resumePath}" target="_blank">View</a></td>
                        <td>${doc.status || "Pending"}</td>
                        <td>
                            <form action="delete_document.php" method="post" 
                                  onsubmit="return confirm('Delete this resume?');">
                                <input type="hidden" name="student_id" value="${doc.student_id}">
                                <input type="hidden" name="resume" value="${doc.resume}">
                                <button type="submit">Delete</button>
                            </form>
                        </td>
                    </tr>
                `;
                table.innerHTML += row;
            });
        })
        .catch(error => {
            console.error("Error fetching documents:", error);
        });
}

// Handle document upload
document.getElementById("uploadDocumentForm").addEventListener("submit", function (event) {
    event.preventDefault();

    let formData = new FormData();
    formData.append("docType", document.getElementById("docType").value);
    formData.append("fileUpload", document.getElementById("fileUpload").files[0]);

    fetch("upload_document.php", {
        method: "POST",
        body: formData
    })
        .then(response => response.text())
        .then(data => {
            alert(data);   // shows upload result
            loadDocuments(); // refresh list
        })
        .catch(error => {
            console.error("Error uploading document:", error);
        });

    closeForm();
});

// Load documents on page load
document.addEventListener("DOMContentLoaded", loadDocuments);
