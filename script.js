let complaints = [];

function scrollToForm() {
    document.getElementById("form").scrollIntoView();
}

document.getElementById("complaintForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.querySelector("input").value;
    let category = document.querySelector("select").value;
    let desc = document.querySelector("textarea").value;

    let complaint = {
        id: Math.floor(Math.random() * 10000),
        name,
        category,
        desc,
        status: "Pending"
    };

    complaints.push(complaint);
    displayComplaints();

    alert("Complaint Submitted!");
    this.reset();
});

function displayComplaints() {
    let container = document.getElementById("cardsContainer");
    container.innerHTML = "";

    complaints.forEach(c => {
        let card = `
            <div class="card">
                <h3>${c.category}</h3>
                <p>${c.desc}</p>
                <small>ID: ${c.id}</small><br>
                <span class="status ${c.status.toLowerCase()}">${c.status}</span>
            </div>
        `;
        container.innerHTML += card;
    });
}