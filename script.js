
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

// SAVE DATA TO LOCAL STORAGE
function storeResumes() {
    localStorage.setItem("savedResumes", JSON.stringify(resumes));
}

// SHOW DASHBOARD
function showHome() {
    editorPage.classList.add("hidden");
    homePage.classList.remove("hidden");

    displayResumes();
}

// SHOW SAVED RESUMES
function showSavedResumes() {
    document.getElementById("savedSection").scrollIntoView({
        behavior: "smooth"
    });
}

// CREATE NEW RESUME
function createNewResume() {

    currentResumeId = null;

    fields.forEach(id => {
        document.getElementById(id).value = "";
    });

    skills = [];

    document.getElementById("educationFields").innerHTML = "";
    document.getElementById("experienceFields").innerHTML = "";

    document.getElementById("editorTitle").textContent =
        "Create New Resume";

    addEducation();
    addExperience();

    updateSkillList();
    updatePreview();

    homePage.classList.add("hidden");
    editorPage.classList.remove("hidden");

    window.scrollTo(0, 0);
}

// ADD SKILL
function addSkill() {

    const input = document.getElementById("skillInput");
    const skill = input.value.trim();

    if (!skill) {
        alert("Please enter a skill.");
        return;
    }

    skills.push(skill);

    input.value = "";

    updateSkillList();
    updatePreview();
}

// DISPLAY SKILLS
function updateSkillList() {

    const list = document.getElementById("skillList");
    list.innerHTML = "";

    skills.forEach((skill, index) => {

        const item = document.createElement("span");
        item.className = "skill-item";

        item.appendChild(document.createTextNode(skill + " "));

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

// ADD EDUCATION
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

// ADD EXPERIENCE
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

// GET EDUCATION DATA
function getEducation() {

    return [...document.querySelectorAll(".education-entry")].map(box => {

        const inputs = box.querySelectorAll("input");

        return {
            degree: inputs[0].value.trim(),
            college: inputs[1].value.trim(),
            year: inputs[2].value.trim()
        };
    });
}

// GET EXPERIENCE DATA
function getExperience() {

    return [...document.querySelectorAll(".experience-entry")].map(box => {

        const inputs = box.querySelectorAll("input, textarea");

        return {
            role: inputs[0].value.trim(),
            company: inputs[1].value.trim(),
            duration: inputs[2].value.trim(),
            description: inputs[3].value.trim()
        };
    });
}

// GET COMPLETE RESUME DATA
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

// SAVE RESUME
function saveResume() {

    const data = getResumeData();

    if (!data.fullName) {
        alert("Please enter your full name.");
        return;
    }

    if (!data.resumeName) {
        data.resumeName = data.fullName + " Resume";
    }

    const now = Date.now();

    if (currentResumeId === null) {

        currentResumeId = now;

        resumes.push({
            id: currentResumeId,
            ...data,
            createdAt: now,
            updatedAt: now
        });

    } else {

        const index = resumes.findIndex(
            resume => resume.id === currentResumeId
        );

        if (index !== -1) {

            resumes[index] = {
                ...resumes[index],
                ...data,
                updatedAt: now
            };
        }
    }

    storeResumes();

    alert("Resume saved successfully!");

    showHome();
}

// DISPLAY SAVED RESUMES
function displayResumes() {

    const list = document.getElementById("resumeList");
    const emptyMessage = document.getElementById("emptyMessage");

    list.innerHTML = "";

    document.getElementById("totalResumes").textContent =
        resumes.length;

    const sevenDaysAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);

    const recentCount = resumes.filter(resume =>
        resume.updatedAt && resume.updatedAt >= sevenDaysAgo
    ).length;

    document.getElementById("recentResumes").textContent =
        recentCount;

    emptyMessage.style.display =
        resumes.length === 0 ? "block" : "none";

    resumes.forEach(resume => {

        const card = document.createElement("div");
        card.className = "resume-card";

        const title = document.createElement("h3");
        title.textContent = resume.resumeName || "My Resume";

        const name = document.createElement("p");
        name.textContent = "Name: " + (resume.fullName || "Not provided");

        const job = document.createElement("p");
        job.textContent = "Role: " + (resume.jobTitle || "Not provided");

        const actions = document.createElement("div");
        actions.className = "card-actions";

        const view = document.createElement("button");
        view.className = "view-btn";
        view.textContent = "View";
        view.onclick = () => viewResume(resume.id);

        const edit = document.createElement("button");
        edit.className = "edit-btn";
        edit.textContent = "Edit";
        edit.onclick = () => editResume(resume.id);

        const remove = document.createElement("button");
        remove.className = "delete-btn";
        remove.textContent = "Delete";
        remove.onclick = () => deleteResume(resume.id);

        actions.append(view, edit, remove);

        card.append(title, name, job, actions);

        list.appendChild(card);
    });
}

// LOAD RESUME INTO EDITOR
function loadResume(resume) {

    currentResumeId = resume.id;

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

    updateSkillList();
    updatePreview();
}

// EDIT RESUME
function editResume(id) {

    const resume = resumes.find(item => item.id === id);

    if (!resume) return;

    loadResume(resume);

    document.getElementById("editorTitle").textContent =
        "Edit Resume";

    homePage.classList.add("hidden");
    editorPage.classList.remove("hidden");

    window.scrollTo(0, 0);
}

// VIEW RESUME
function viewResume(id) {

    const resume = resumes.find(item => item.id === id);

    if (!resume) return;

    loadResume(resume);

    document.getElementById("editorTitle").textContent =
        "Resume Preview";

    homePage.classList.add("hidden");
    editorPage.classList.remove("hidden");

    window.scrollTo(0, 0);
}

// DELETE RESUME
function deleteResume(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this resume?"
    );

    if (!confirmDelete) return;

    resumes = resumes.filter(resume => resume.id !== id);

    storeResumes();

    displayResumes();
}

// UPDATE LIVE PREVIEW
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

    // SKILLS
    const skillPreview = document.getElementById("previewSkills");
    skillPreview.innerHTML = "";

    skills.forEach(skill => {

        const li = document.createElement("li");
        li.textContent = skill;

        skillPreview.appendChild(li);
    });

    // EDUCATION
    const educationPreview =
        document.getElementById("previewEducation");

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

    // EXPERIENCE
    const experiencePreview =
        document.getElementById("previewExperience");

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

// LIVE PREVIEW EVENT LISTENERS
fields.forEach(id => {

    document.getElementById(id).addEventListener(
        "input",
        updatePreview
    );
});

// DOWNLOAD PDF
function downloadResume() {
    window.print();
}

// INITIALIZE DASHBOARD
showHome();
