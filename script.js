
let resumes = JSON.parse(localStorage.getItem("savedResumes")) || [];

let currentResumeId = null;
let skills = [];

const homePage = document.getElementById("homePage");
const editorPage = document.getElementById("editorPage");

const fields = [
    "resumeName",
    "fullName",
    "jobTitle",
    "email",
    "phone",
    "address",
    "summary"
];

// Show Home Page
function showHome() {
    editorPage.classList.add("hidden");
    homePage.classList.remove("hidden");
    displayResumes();
}

// Open Editor
function showEditor() {
    homePage.classList.add("hidden");
    editorPage.classList.remove("hidden");
}

// Create New Resume
function createNewResume() {
    currentResumeId = null;

    fields.forEach(id => {
        document.getElementById(id).value = "";
    });

    skills = [];

    document.getElementById("educationFields").innerHTML = "";
    document.getElementById("experienceFields").innerHTML = "";

    document.getElementById("editorTitle").textContent = "Create New Resume";

    addEducation();
    addExperience();

    updateSkillList();
    updatePreview();
    showEditor();
}

// Add Skill
function addSkill() {
    const input = document.getElementById("skillInput");
    const skill = input.value.trim();

    if (skill === "") {
        alert("Please enter a skill.");
        return;
    }

    skills.push(skill);

    input.value = "";
    updateSkillList();
    updatePreview();
}

// Display Skills
function updateSkillList() {
    const list = document.getElementById("skillList");
    list.innerHTML = "";

    skills.forEach((skill, index) => {
        const item = document.createElement("span");
        item.className = "skill-item";
        item.append(document.createTextNode(skill + " "));

        const remove = document.createElement("button");
        remove.type = "button";
        remove.textContent = "×";
        remove.onclick = () => {
            skills.splice(index, 1);
            updateSkillList();
            updatePreview();
        };

        item.appendChild(remove);
        list.appendChild(item);
    });
}

// Add Education
function addEducation(data = {}) {
    const container = document.getElementById("educationFields");

    const box = document.createElement("div");
    box.className = "entry-box education-entry";

    const degree = document.createElement("input");
    degree.placeholder = "Degree / Course";
    degree.value = data.degree || "";

    const college = document.createElement("input");
    college.placeholder = "College / University";
    college.value = data.college || "";

    const year = document.createElement("input");
    year.placeholder = "Year / CGPA";
    year.value = data.year || "";

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-btn";
    remove.textContent = "Remove";

    remove.onclick = () => {
        box.remove();
        updatePreview();
    };

    [degree, college, year].forEach(input => {
        input.addEventListener("input", updatePreview);
    });

    box.append(degree, college, year, remove);
    container.appendChild(box);
}

// Add Experience
function addExperience(data = {}) {
    const container = document.getElementById("experienceFields");

    const box = document.createElement("div");
    box.className = "entry-box experience-entry";

    const role = document.createElement("input");
    role.placeholder = "Job Role / Project Title";
    role.value = data.role || "";

    const company = document.createElement("input");
    company.placeholder = "Company / Organization";
    company.value = data.company || "";

    const duration = document.createElement("input");
    duration.placeholder = "Duration";
    duration.value = data.duration || "";

    const description = document.createElement("textarea");
    description.placeholder = "Describe your work or project";
    description.value = data.description || "";

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-btn";
    remove.textContent = "Remove";

    remove.onclick = () => {
        box.remove();
        updatePreview();
    };

    [role, company, duration, description].forEach(input => {
        input.addEventListener("input", updatePreview);
    });

    box.append(role, company, duration, description, remove);
    container.appendChild(box);
}

// Get Education Data
function getEducation() {
    return [...document.querySelectorAll(".education-entry")].map(box => {
        const inputs = box.querySelectorAll("input");

        return {
            degree: inputs[0].value,
            college: inputs[1].value,
            year: inputs[2].value
        };
    });
}

// Get Experience Data
function getExperience() {
    return [...document.querySelectorAll(".experience-entry")].map(box => {
        const inputs = box.querySelectorAll("input, textarea");

        return {
            role: inputs[0].value,
            company: inputs[1].value,
            duration: inputs[2].value,
            description: inputs[3].value
        };
    });
}

// Get Resume Data
function getResumeData() {
    const data = {};

    fields.forEach(id => {
        data[id] = document.getElementById(id).value.trim();
    });

    data.skills = [...skills];
    data.education = getEducation();
    data.experience = getExperience();

    return data;
}

// Save Resume
function saveResume() {
    const data = getResumeData();

    if (!data.fullName) {
        alert("Please enter your full name.");
        return;
    }

    if (!data.resumeName) {
        data.resumeName = data.fullName + " Resume";
    }

    if (currentResumeId === null) {
        currentResumeId = Date.now();

        resumes.push({
            id: currentResumeId,
            ...data
        });
    } else {
        const index = resumes.findIndex(
            resume => resume.id === currentResumeId
        );

        if (index !== -1) {
            resumes[index] = {
                id: currentResumeId,
                ...data
            };
        }
    }

    localStorage.setItem("savedResumes", JSON.stringify(resumes));

    alert("Resume saved successfully!");

    showHome();
}

// Display Saved Resumes
function displayResumes() {
    const list = document.getElementById("resumeList");
    const emptyMessage = document.getElementById("emptyMessage");

    list.innerHTML = "";

    emptyMessage.style.display =
        resumes.length === 0 ? "block" : "none";

    resumes.forEach(resume => {
        const card = document.createElement("div");
        card.className = "resume-card";

        const title = document.createElement("h3");
        title.textContent = resume.resumeName || "My Resume";

        const name = document.createElement("p");
        name.textContent = resume.fullName || "No name";

        const job = document.createElement("p");
        job.textContent = resume.jobTitle || "No job title";

        const actions = document.createElement("div");
        actions.className = "card-actions";

        const edit = document.createElement("button");
        edit.className = "edit-btn";
        edit.textContent = "Edit";
        edit.onclick = () => editResume(resume.id);

        const remove = document.createElement("button");
        remove.className = "delete-btn";
        remove.textContent = "Delete";
        remove.onclick = () => deleteResume(resume.id);

        actions.append(edit, remove);
        card.append(title, name, job, actions);
        list.appendChild(card);
    });
}

// Edit Existing Resume
function editResume(id) {
    const resume = resumes.find(item => item.id === id);

    if (!resume) return;

    currentResumeId = id;

    fields.forEach(field => {
        document.getElementById(field).value = resume[field] || "";
    });

    skills = [...(resume.skills || [])];

    document.getElementById("educationFields").innerHTML = "";
    document.getElementById("experienceFields").innerHTML = "";

    (resume.education || []).forEach(item => addEducation(item));
    (resume.experience || []).forEach(item => addExperience(item));

    if (!resume.education || resume.education.length === 0) {
        addEducation();
    }

    if (!resume.experience || resume.experience.length === 0) {
        addExperience();
    }

    document.getElementById("editorTitle").textContent = "Edit Resume";

    updateSkillList();
    updatePreview();
    showEditor();
}

// Delete Resume
function deleteResume(id) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this resume?"
    );

    if (!confirmDelete) return;

    resumes = resumes.filter(resume => resume.id !== id);

    localStorage.setItem("savedResumes", JSON.stringify(resumes));

    displayResumes();
}

// Update Resume Preview
function updatePreview() {
    const name = document.getElementById("fullName").value;
    const job = document.getElementById("jobTitle").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const address = document.getElementById("address").value;
    const summary = document.getElementById("summary").value;

    document.getElementById("previewName").textContent =
        name || "Your Name";

    document.getElementById("previewJob").textContent =
        job || "Your Job Title";

    document.getElementById("previewContact").textContent =
        [email, phone, address].filter(Boolean).join(" | ") ||
        "Email | Phone | Address";

    document.getElementById("previewSummary").textContent =
        summary || "Your summary will appear here.";

    const skillPreview = document.getElementById("previewSkills");
    skillPreview.innerHTML = "";

    skills.forEach(skill => {
        const li = document.createElement("li");
        li.textContent = skill;
        skillPreview.appendChild(li);
    });

    const educationPreview = document.getElementById("previewEducation");
    educationPreview.innerHTML = "";

    getEducation().forEach(item => {
        if (!item.degree && !item.college && !item.year) return;

        const div = document.createElement("div");
        div.className = "preview-entry";

        const heading = document.createElement("h4");
        heading.textContent = item.degree;

        const college = document.createElement("p");
        college.textContent = item.college;

        const year = document.createElement("p");
        year.textContent = item.year;

        div.append(heading, college, year);
        educationPreview.appendChild(div);
    });

    const experiencePreview = document.getElementById("previewExperience");
    experiencePreview.innerHTML = "";

    getExperience().forEach(item => {
        if (!item.role && !item.company && !item.description) return;

        const div = document.createElement("div");
        div.className = "preview-entry";

        const heading = document.createElement("h4");
        heading.textContent = item.role;

        const company = document.createElement("p");
        company.textContent = item.company;

        const duration = document.createElement("p");
        duration.textContent = item.duration;

        const description = document.createElement("p");
        description.textContent = item.description;

        div.append(heading, company, duration, description);
        experiencePreview.appendChild(div);
    });
}

// Update Preview When Personal Details Change
fields.forEach(id => {
    document.getElementById(id).addEventListener("input", updatePreview);
});

// Download / Print PDF
function downloadResume() {
    window.print();
}

// Open Home Page Initially
showHome();
