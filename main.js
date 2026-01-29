/* ===============================
   Smooth Scroll for Navigation
================================ */
document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', e => {
        const targetId = link.getAttribute('href');
        if (targetId && targetId !== "#" && document.querySelector(targetId)) {
            e.preventDefault();
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});


/* ===============================
   Jobs Data
================================ */
const jobs = [
    {
        title: "Nurse",
        field: "Medical",
        location: "Gaza City",
        duration: "3 Months",
        salary: "1200 NIS",
        status: "Open",
        requirements: "Nursing diploma + 1 year experience",
        description: "Providing medical care in local clinics"
    },
    {
        title: "Administrative Assistant",
        field: "Admin",
        location: "Khan Younis",
        duration: "6 Months",
        salary: "1500 NIS",
        status: "Open",
        requirements: "Office skills, MS Word",
        description: "Supporting daily administrative operations"
    },
    {
        title: "IT Technician",
        field: "IT",
        location: "Rafah",
        duration: "4 Months",
        salary: "1800 NIS",
        status: "Filled",
        requirements: "Basic networking + hardware",
        description: "Technical support and maintenance"
    },
    {
        title: "Teaching Assistant",
        field: "Education",
        location: "Gaza City",
        duration: "5 Months",
        salary: "1300 NIS",
        status: "Open",
        requirements: "Education background",
        description: "Assisting teachers in classrooms"
    },
    {
        title: "Security Staff",
        field: "Security",
        location: "Gaza",
        duration: "4 Months",
        salary: "700 NIS",
        status: "Filled",
        requirements: "Body Shape",
        description: "Secure gate"
    },
    {
        title: "Teacher Assistant",
        field: "Education",
        location: "Jabalia",
        duration: "6 Months",
        salary: "1300 NIS",
        status: "Open",
        requirements: "Education background",
        description: "Assist Head Teacher"
    }
];


/* ===============================
   Render Jobs Table
================================ */
const tableBody = document.getElementById("jobsTableBody");

function renderJobs(data) {
    tableBody.innerHTML = "";

    data.forEach((job, index) => {
        const statusClass = job.status === "Open"
            ? "status-badge bg-success"
            : "status-badge bg-secondary";

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${job.title}</td>
            <td>${job.field}</td>
            <td>${job.location}</td>
            <td>${job.duration}</td>
            <td>${job.salary}</td>
            <td><span class="${statusClass}">${job.status}</span></td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="openModal(${index})">
                    View
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

renderJobs(jobs);


/* ===============================
   Modal Dynamic Content
================================ */
function openModal(index) {
    const job = jobs[index];

    document.getElementById("modalJobTitle").textContent = job.title;
    document.getElementById("modalJobCategory").textContent = job.field;
    document.getElementById("modalJobLocation").textContent = job.location;
    document.getElementById("modalJobDuration").textContent = job.duration;
    document.getElementById("modalJobSalary").textContent = job.salary;
    document.getElementById("modalJobRequirements").textContent = job.requirements;
    document.getElementById("modalJobDescription").textContent = job.description;

    const modal = new bootstrap.Modal(document.getElementById("jobModal"));
    modal.show();
}


/* ===============================
   Search & Filter
================================ */

const searchInput = document.getElementById("jobSearch");
const filterSelect = document.getElementById("jobFilter");

// التحقق من وجود العناصر في الصفحة
if (searchInput && filterSelect) {
    searchInput.addEventListener("input", filterJobs);
    filterSelect.addEventListener("change", filterJobs);
}

function filterJobs() {
    const searchValue = searchInput.value.toLowerCase().trim();
    const filterValue = filterSelect.value;

    const filtered = jobs.filter(job => {
        // البحث في العنوان + الموقع + المجال + الحالة
        const matchSearch =
            job.title.toLowerCase().includes(searchValue) ||
            job.location.toLowerCase().includes(searchValue) ||
            job.field.toLowerCase().includes(searchValue) ||
            job.status.toLowerCase().includes(searchValue);

        const matchFilter = filterValue === "all" || job.field === filterValue;
        return matchSearch && matchFilter;
    });

    renderJobs(filtered);
}


/* ===============================
   Video Controls
================================ */
const video = document.getElementById("introVideo");

document.getElementById("playBtn").onclick = () => video.play();
document.getElementById("pauseBtn").onclick = () => video.pause();
document.getElementById("muteBtn").onclick = () => {
    video.muted = !video.muted;
};


/* ===============================
   Accordion Data (Training Courses)
================================ */
const courses = [
    { title: "Basic First Aid", content: "Learn emergency medical response skills." },
    { title: "Computer Basics", content: "Introduction to computer usage." },
    { title: "Communication Skills", content: "Improve workplace communication." }
];

const accordion = document.getElementById("trainingAccordion");

courses.forEach((course, i) => {
    accordion.innerHTML += `
        <div class="accordion-item">
            <h2 class="accordion-header">
                <button class="accordion-button ${i !== 0 ? 'collapsed' : ''}" 
                        data-bs-toggle="collapse" 
                        data-bs-target="#course${i}">
                    ${course.title}
                </button>
            </h2>
            <div id="course${i}" class="accordion-collapse collapse ${i === 0 ? 'show' : ''}">
                <div class="accordion-body">
                    ${course.content}
                </div>
            </div>
        </div>
    `;
});


/* ===============================
   Contact Form Submit
================================ */
const form = document.getElementById("jobApplicationForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", e => {
    e.preventDefault();

    formMessage.textContent = "Application submitted successfully ✅";
    formMessage.style.color = "green";

    form.reset();
});
