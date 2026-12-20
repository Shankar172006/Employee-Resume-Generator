
let skills = [];
let experienceCount = 0;
let educationCount = 0;

// Personal information live preview

const personalFields = [
    "name", "job", "email", "phone", "address", "summary"
];

personalFields.forEach(function(id) {
    document.getElementById(id).addEventListener("input", updateResume);
});

// Add Technical Skills

function addSkill() {
    const input = document.getElementById("skillInput");
    const skill = input.value.trim();

    if (skill === "") {
        alert("Please enter a skill");
        return;
    }

    if (skills.some(s => s.toLowerCase() === skill.toLowerCase())) {
        alert("This skill is already added");
        return;
    }

    skills.push(skill);
    input.value = "";

    displaySkills();
    updateResume();
}

function removeSkill(index) {
    skills.splice(index, 1);
    displaySkills();
    updateResume();
}

function displaySkills() {
    const list = document.getElementById("skillList");
    list.replaceChildren();

    skills.forEach(function(skill, index) {
        const li = document.createElement("li");
        const span = document.createElement("span");
        const button = document.createElement("button");

        span.textContent = skill;
        button.textContent = "Remove";
        button.className = "remove-button";
        button.type = "button";
        button.onclick = function() {
            removeSkill(index);
        };

        li.append(span, button);
        list.appendChild(li);
    });
}

// Add Work Experience

function addExperience() {
    experienceCount++;

    const container = document.getElementById("experienceFields");

    const card = document.createElement("div");
    card.className = "entry-card experience-card";

    card.innerHTML = `
        <h4>Experience ${experienceCount}</h4>

        <input type="text" class="company"
        placeholder="Company Name">

        <input type="text" class="role"
        placeholder="Job Role">

        <input type="text" class="duration"
        placeholder="Duration (Example: 2024 - 2025)">

        <textarea class="responsibilities"
        placeholder="Describe your responsibilities"></textarea>

        <button type="button" class="remove-button"
        onclick="this.parentElement.remove(); updateResume();">
        Remove Experience
        </button>
    `;

    container.appendChild(card);
    updateResume();
}

// Add Educational Qualifications

function addEducation() {
    educationCount++;

    const container = document.getElementById("educationFields");

    const card = document.createElement("div");
    card.className = "entry-card education-card";

    card.innerHTML = `
        <h4>Education ${educationCount}</h4>

        <input type="text" class="degree"
        placeholder="Degree / Qualification">

        <input type="text" class="college"
        placeholder="College / University Name">

        <input type="text" class="year"
        placeholder="Graduation Year">

        <input type="text" class="grade"
        placeholder="Percentage / CGPA">

        <button type="button" class="remove-button"
        onclick="this.parentElement.remove(); updateResume();">
        Remove Education
        </button>
    `;

    container.appendChild(card);
    updateResume();
}

// Helper function to create resume entries safely

function createEntry(title, details) {
    const entry = document.createElement("div");
    entry.className = "resume-entry";

    const heading = document.createElement("h4");
    heading.textContent = title;
    entry.appendChild(heading);

    details.forEach(function(detail) {
        if (detail) {
            const p = document.createElement("p");
            p.textContent = detail;
            entry.appendChild(p);
        }
    });

    return entry;
}

// Update Resume Preview

function updateResume() {

    const name = document.getElementById("name").value.trim();
    const job = document.getElementById("job").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();
    const summary = document.getElementById("summary").value.trim();

    document.getElementById("previewName").textContent =
        name || "Your Name";

    document.getElementById("previewJob").textContent =
        job || "Your Job Title";

    const contact = [email, phone, address].filter(Boolean);

    document.getElementById("previewContact").textContent =
        contact.length ? contact.join(" | ") : "Email | Phone | Address";

    document.getElementById("previewSummary").textContent =
        summary || "Your professional summary will appear here.";

    // Display Skills

    const skillPreview = document.getElementById("previewSkills");
    skillPreview.replaceChildren();

    if (skills.length === 0) {
        const li = document.createElement("li");
        li.textContent = "Your skills will appear here.";
        skillPreview.appendChild(li);
    } else {
        skills.forEach(function(skill) {
            const li = document.createElement("li");
            li.textContent = skill;
            skillPreview.appendChild(li);
        });
    }

    // Display Work Experience

    const experiencePreview =
        document.getElementById("previewExperience");

    experiencePreview.replaceChildren();

    const experiences =
        document.querySelectorAll(".experience-card");

    if (experiences.length === 0) {
        experiencePreview.textContent =
            "Your work experience will appear here.";
    }

    experiences.forEach(function(card) {

        const company = card.querySelector(".company").value.trim();
        const role = card.querySelector(".role").value.trim();
        const duration = card.querySelector(".duration").value.trim();
        const responsibilities =
            card.querySelector(".responsibilities").value.trim();

        if (company || role || duration || responsibilities) {
            const title = [role, company].filter(Boolean).join(" - ");

            const details = [duration, responsibilities];

            experiencePreview.appendChild(
                createEntry(title || "Work Experience", details)
            );
        }
    });

    // Display Education

    const educationPreview =
        document.getElementById("previewEducation");

    educationPreview.replaceChildren();

    const educations =
        document.querySelectorAll(".education-card");

    if (educations.length === 0) {
        educationPreview.textContent =
            "Your educational qualifications will appear here.";
    }

    educations.forEach(function(card) {

        const degree = card.querySelector(".degree").value.trim();
        const college = card.querySelector(".college").value.trim();
        const year = card.querySelector(".year").value.trim();
        const grade = card.querySelector(".grade").value.trim();

        if (degree || college || year || grade) {
            const title = degree || "Educational Qualification";

            const details = [
                college,
                year ? "Graduation: " + year : "",
                grade ? "Percentage / CGPA: " + grade : ""
            ];

            educationPreview.appendChild(
                createEntry(title, details)
            );
        }
    });
}

// Update preview when experience or education is edited

document.addEventListener("input", function(event) {
    if (
        event.target.closest(".experience-card") ||
        event.target.closest(".education-card")
    ) {
        updateResume();
    }
});

// Add one empty entry for each section when the website opens

addExperience();
addEducation();

updateResume();

console.log("Employee Resume Generator Loaded Successfully");
