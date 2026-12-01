
/* =========================================
   PROFESSIONAL CV BUILDER
   Tasks 6, 7 and 8
========================================= */

/* =========================================
   SECURITY: SAFE OUTPUT
   Escape user input before displaying it.
========================================= */

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };
        return entities[character];
    });
}

function getValue(id) {
    return document.getElementById(id).value.trim();
}

/* =========================================
   ADD MULTIPLE EDUCATION ENTRIES
========================================= */

const educationContainer =
    document.getElementById("educationContainer");

document.getElementById("addEducation").addEventListener("click", function () {

    const entry = document.createElement("div");
    entry.className = "entry-card education-entry";

    entry.innerHTML = `
        <div class="form-grid">
            <div class="form-group">
                <label>Qualification *</label>
                <input type="text" class="edu-degree"
                       maxlength="100" required>
            </div>

            <div class="form-group">
                <label>Institution *</label>
                <input type="text" class="edu-school"
                       maxlength="120" required>
            </div>

            <div class="form-group">
                <label>Start Year</label>
                <input type="text" class="edu-start" maxlength="10">
            </div>

            <div class="form-group">
                <label>End Year</label>
                <input type="text" class="edu-end" maxlength="20">
            </div>
        </div>

        <button type="button" class="secondary-btn remove-entry">
            Remove Education
        </button>
    `;

    educationContainer.appendChild(entry);
});

/* =========================================
   ADD MULTIPLE EXPERIENCE ENTRIES
========================================= */

const experienceContainer =
    document.getElementById("experienceContainer");

document.getElementById("addExperience").addEventListener("click", function () {

    const entry = document.createElement("div");
    entry.className = "entry-card experience-entry";

    entry.innerHTML = `
        <div class="form-grid">
            <div class="form-group">
                <label>Job Title</label>
                <input type="text" class="exp-job" maxlength="100">
            </div>

            <div class="form-group">
                <label>Company Name</label>
                <input type="text" class="exp-company" maxlength="120">
            </div>

            <div class="form-group">
                <label>Duration</label>
                <input type="text" class="exp-duration" maxlength="50">
            </div>

            <div class="form-group full-width">
                <label>Responsibilities</label>
                <textarea class="exp-description"
                          rows="3" maxlength="500"></textarea>
            </div>
        </div>

        <button type="button" class="secondary-btn remove-entry">
            Remove Experience
        </button>
    `;

    experienceContainer.appendChild(entry);
});

/* =========================================
   REMOVE DYNAMIC ENTRIES
========================================= */

document.addEventListener("click", function (event) {

    if (event.target.classList.contains("remove-entry")) {

        const entry = event.target.closest(".entry-card");

        if (entry) {
            entry.remove();
        }
    }
});

/* =========================================
   PROFILE PHOTO UPLOAD
   Validate image type and file size.
========================================= */

let uploadedPhoto = "";

const photoInput = document.getElementById("photo");
const photoPreview = document.getElementById("photoPreview");

photoInput.addEventListener("change", function () {

    const file = this.files[0];

    uploadedPhoto = "";
    photoPreview.hidden = true;

    if (!file) return;

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (!allowedTypes.includes(file.type)) {
        alert("Please select a JPG, PNG or WebP image.");
        this.value = "";
        return;
    }

    if (file.size > 2 * 1024 * 1024) {
        alert("Image size must not exceed 2 MB.");
        this.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {

        uploadedPhoto = event.target.result;

        photoPreview.src = uploadedPhoto;
        photoPreview.hidden = false;
    };

    reader.onerror = function () {
        alert("Unable to read this image. Please try again.");
        photoInput.value = "";
    };

    reader.readAsDataURL(file);
});

/* =========================================
   GENERATE PROFESSIONAL CV
========================================= */

const cvForm = document.getElementById("cvForm");

const previewSection =
    document.getElementById("cvPreviewSection");

const builderFeedback =
    document.getElementById("builderFeedback");

cvForm.addEventListener("submit", function (event) {

    event.preventDefault();

    builderFeedback.textContent = "";

    const name = getValue("fullName");
    const jobTitle = getValue("jobTitle");
    const email = getValue("cvEmail");
    const phone = getValue("phone");
    const location = getValue("location");
    const summary = getValue("summary");
    const skillsText = getValue("skillsInput");

    /* Validate personal information */

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2 || name.length > 60) {
        showBuilderError("Name must contain between 2 and 60 characters.");
        return;
    }

    if (!emailPattern.test(email)) {
        showBuilderError("Please enter a valid email address.");
        return;
    }

    if (summary.length < 20) {
        showBuilderError("Professional summary must contain at least 20 characters.");
        return;
    }

    if (skillsText.length < 2) {
        showBuilderError("Please enter at least one skill.");
        return;
    }

    if (!document.getElementById("privacyConsent").checked) {
        showBuilderError("Please confirm your information before generating your CV.");
        return;
    }

    /* Validate and collect education */

    const educationEntries = [];

    document.querySelectorAll(".education-entry").forEach(function (entry) {

        const degree = entry.querySelector(".edu-degree").value.trim();
        const school = entry.querySelector(".edu-school").value.trim();
        const start = entry.querySelector(".edu-start").value.trim();
        const end = entry.querySelector(".edu-end").value.trim();

        educationEntries.push({
            degree: degree,
            school: school,
            start: start,
            end: end
        });
    });

    if (educationEntries.length === 0) {
        showBuilderError("Please add at least one education entry.");
        return;
    }

    /* Collect experience */

    const experienceEntries = [];

    document.querySelectorAll(".experience-entry").forEach(function (entry) {

        const job = entry.querySelector(".exp-job").value.trim();
        const company = entry.querySelector(".exp-company").value.trim();
        const duration = entry.querySelector(".exp-duration").value.trim();
        const description = entry.querySelector(".exp-description").value.trim();

        if (job || company || duration || description) {

            experienceEntries.push({
                job: job,
                company: company,
                duration: duration,
                description: description
            });
        }
    });

    /* Generate CV content */

    document.getElementById("previewName").textContent = name;
    document.getElementById("previewJobTitle").textContent = jobTitle;

    document.getElementById("previewContact").textContent =
        [email, phone, location].filter(Boolean).join(" | ");

    document.getElementById("previewSummary").textContent = summary;

    /* Display education safely */

    const educationOutput =
        document.getElementById("previewEducation");

    educationOutput.replaceChildren();

    educationEntries.forEach(function (item) {

        const div = document.createElement("div");
        div.className = "cv-entry";

        div.innerHTML = `
            <h3>${escapeHTML(item.degree)}</h3>
            <p>${escapeHTML(item.school)}</p>
            <p>${escapeHTML([item.start, item.end].filter(Boolean).join(" - "))}</p>
        `;

        educationOutput.appendChild(div);
    });

    /* Display experience safely */

    const experienceOutput =
        document.getElementById("previewExperience");

    experienceOutput.replaceChildren();

    if (experienceEntries.length === 0) {

        const message = document.createElement("p");
        message.textContent = "No work experience added.";
        experienceOutput.appendChild(message);

    } else {

        experienceEntries.forEach(function (item) {

            const div = document.createElement("div");
            div.className = "cv-entry";

            div.innerHTML = `
                <h3>${escapeHTML(item.job || "Experience")}</h3>
                <p>${escapeHTML(item.company)}</p>
                <p>${escapeHTML(item.duration)}</p>
                <p>${escapeHTML(item.description)}</p>
            `;

            experienceOutput.appendChild(div);
        });
    }

    /* Display skills */

    const skillsOutput =
        document.getElementById("previewSkills");

    skillsOutput.replaceChildren();

    const skills = skillsText
        .split(",")
        .map(skill => skill.trim())
        .filter(Boolean);

    skills.forEach(function (skill) {

        const li = document.createElement("li");
        li.textContent = skill;

        skillsOutput.appendChild(li);
    });

    /* Display profile photo */

    const previewPhoto = document.getElementById("previewPhoto");

    if (uploadedPhoto) {
        previewPhoto.src = uploadedPhoto;
        previewPhoto.hidden = false;
    } else {
        previewPhoto.removeAttribute("src");
        previewPhoto.hidden = true;
    }

    /* Display generated CV */

    previewSection.hidden = false;

    builderFeedback.textContent = "Your CV has been generated successfully!";
    builderFeedback.className = "success";

    previewSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

function showBuilderError(message) {

    builderFeedback.textContent = message;
    builderFeedback.className = "error";
}

/* =========================================
   EDIT CV INFORMATION
========================================= */

document.getElementById("editCV").addEventListener("click", function () {

    document.getElementById("builder").scrollIntoView({
        behavior: "smooth"
    });
});

/* =========================================
   DOWNLOAD / PRINT CV AS PDF
========================================= */

document.getElementById("downloadCV").addEventListener("click", function () {

    window.print();
});

/* =========================================
   TASK 6: SKILLS VISIBILITY TOGGLE
========================================= */

const toggleSkills =
    document.getElementById("togglePreviewSkills");

const previewSkills =
    document.getElementById("previewSkills");

toggleSkills.addEventListener("click", function () {

    const isHidden = previewSkills.hidden;

    previewSkills.hidden = !isHidden;

    toggleSkills.textContent =
        isHidden ? "Hide Skills" : "Show Skills";

});

/* =========================================
   TASK 7: PUBLIC API INTEGRATION
   Fetch quotes using async/await.
========================================= */

const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const quoteStatus = document.getElementById("quoteStatus");
const newQuoteButton = document.getElementById("newQuoteButton");

async function fetchInspirationalQuote() {

    quoteStatus.textContent = "Loading a new quote...";
    quoteText.textContent = "";
    quoteAuthor.textContent = "";

    newQuoteButton.disabled = true;

    try {

        const response = await fetch(
            "https://dummyjson.com/quotes/random"
        );

        if (!response.ok) {
            throw new Error("API request failed: " + response.status);
        }

        const data = await response.json();

        if (
            typeof data.quote !== "string" ||
            typeof data.author !== "string" ||
            !data.quote.trim() ||
            !data.author.trim()
        ) {
            throw new Error("Incomplete quote data received.");
        }

        quoteText.textContent = `"${data.quote}"`;
        quoteAuthor.textContent = "— " + data.author;

        quoteStatus.textContent = "Quote loaded successfully.";

    } catch (error) {

        console.error("Quote API error:", error);

        quoteText.textContent =
            "Sorry, the inspirational quote is currently unavailable.";

        quoteAuthor.textContent = "";

        quoteStatus.textContent =
            "Please check your internet connection and try again.";

    } finally {

        newQuoteButton.disabled = false;
    }
}

fetchInspirationalQuote();

newQuoteButton.addEventListener(
    "click",
    fetchInspirationalQuote
);

/* =========================================
   TASK 6 & 8: CONTACT FORM VALIDATION
   This demo does not send messages.
========================================= */

const contactForm =
    document.getElementById("contactForm");

const formFeedback =
    document.getElementById("formFeedback");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = getValue("contactName");
    const email = getValue("contactEmail");
    const subject = getValue("contactSubject");
    const message = getValue("contactMessage");

    const errors = [];

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2 || name.length > 60) {
        errors.push("Name must contain between 2 and 60 characters.");
    }

    if (!emailPattern.test(email)) {
        errors.push("Please enter a valid email address.");
    }

    if (subject.length < 3 || subject.length > 100) {
        errors.push("Subject must contain between 3 and 100 characters.");
    }

    if (message.length < 10 || message.length > 1000) {
        errors.push("Message must contain between 10 and 1000 characters.");
    }

    if (errors.length > 0) {

        formFeedback.textContent = errors.join(" ");
        formFeedback.className = "error";

        return;
    }

    formFeedback.textContent =
        "Validation successful! Your message is ready. This demonstration form does not send messages.";

    formFeedback.className = "success";

    contactForm.reset();

});