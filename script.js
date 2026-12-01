
/* ==================================================
   TASK 6, 7 AND 8: JAVASCRIPT FUNCTIONALITY
   This file manages interactive features, API
   integration, form validation and safer input handling.
================================================== */


/* ==================================================
   PART 1: SHOW AND HIDE SKILLS
   DOM manipulation controls the visibility of skills.
================================================== */

const toggleButton = document.getElementById("toggleSkills");
const skillsContent = document.getElementById("skillsContent");

toggleButton.addEventListener("click", function () {

    // Check whether the skills content is visible.
    const skillsAreVisible = !skillsContent.hidden;

    // Change the visibility of the skills content.
    skillsContent.hidden = skillsAreVisible;

    // Update button text and accessibility information.
    if (skillsAreVisible) {

        toggleButton.textContent = "Show Skills";

        toggleButton.setAttribute("aria-expanded", "false");

    } else {

        toggleButton.textContent = "Hide Skills";

        toggleButton.setAttribute("aria-expanded", "true");
    }
});

/* ==================================================
   PART 2: CONTACT FORM VALIDATION
   User input is checked before accepting the form.
   This demonstration does not send messages to a server.
================================================== */

const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", function (event) {

    // Prevent the default form submission.
    event.preventDefault();

    // Read and trim the user's input.
    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();


    // Store validation errors.
    const errors = [];


    // Validate name length.
    if (name.length < 2 || name.length > 60) {

        errors.push(
            "Name must contain between 2 and 60 characters."
        );
    }


    // Validate email format and maximum length.
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.length > 254 || !emailPattern.test(email)) {

        errors.push(
            "Please enter a valid email address."
        );
    }


    // Validate subject length.
    if (subject.length < 3 || subject.length > 100) {

        errors.push(
            "Subject must contain between 3 and 100 characters."
        );
    }


    // Validate message length.
    if (message.length < 10 || message.length > 1000) {

        errors.push(
            "Message must contain between 10 and 1000 characters."
        );
    }


    // Display validation errors safely.
    if (errors.length > 0) {

        formFeedback.textContent = errors.join(" ");

        formFeedback.style.color = "#c62828";

        return;
    }


    // Display a confirmation after successful validation.
    formFeedback.textContent =
        "Validation successful! Your message is ready. Please note that this demonstration form does not send messages.";

    formFeedback.style.color = "#087f8c";


    // Reset the form after successful validation.
    contactForm.reset();

});


/* ==================================================
   PART 3: PUBLIC API INTEGRATION
   Fetch inspirational quotes using Fetch API
   and asynchronous JavaScript.
================================================== */


// Select the quote section elements.
const quoteText = document.getElementById("quoteText");

const quoteAuthor = document.getElementById("quoteAuthor");

const quoteStatus = document.getElementById("quoteStatus");

const newQuoteButton = document.getElementById("newQuoteButton");


// Function to fetch inspirational quotes.
async function fetchInspirationalQuote() {

    // Display loading information.
    quoteStatus.textContent = "Loading a new quote...";

    quoteText.textContent = "";

    quoteAuthor.textContent = "";

    newQuoteButton.disabled = true;


    try {

        // Request a random quote from the public API.
        const response = await fetch(
            "https://dummyjson.com/quotes/random"
        );


        // Check whether the API request was successful.
        if (!response.ok) {

            throw new Error(
                `API request failed with status ${response.status}`
            );
        }


        // Convert the response into JSON data.
        const data = await response.json();


        // Validate the received API data.
        if (
            typeof data.quote !== "string" ||
            typeof data.author !== "string" ||
            !data.quote.trim() ||
            !data.author.trim()
        ) {

            throw new Error(
                "The API returned incomplete quote data."
            );
        }


        // Display API information using safe text insertion.
        quoteText.textContent = `"${data.quote}"`;

        quoteAuthor.textContent = `— ${data.author}`;

        quoteStatus.textContent = "Quote loaded successfully.";


        // Apply the fade-in animation.
        const quoteCard = document.querySelector(".quote-card");

        quoteCard.classList.remove("loaded");

        void quoteCard.offsetWidth;

        quoteCard.classList.add("loaded");


    } catch (error) {

        // Handle network and API errors.
        console.error("Quote API error:", error);

        quoteText.textContent =
            "Sorry, the inspirational quote is currently unavailable.";

        quoteAuthor.textContent = "";

        quoteStatus.textContent =
            "Please check your internet connection and try again.";


    } finally {

        // Re-enable the button after the request.
        newQuoteButton.disabled = false;
    }
}


// Load a quote automatically when the website opens.
fetchInspirationalQuote();


// Load another quote when the button is clicked.
newQuoteButton.addEventListener(
    "click",
    fetchInspirationalQuote
);


/* ==================================================
   PART 4: SECURITY PRACTICES
   Safe DOM methods are used to display user input
   and external API information as plain text.
================================================== */

// SECURITY NOTES:
//
// 1. textContent is used instead of innerHTML.
// 2. User input is trimmed before validation.
// 3. Input lengths are checked in JavaScript.
// 4. API response fields are checked before display.
// 5. API errors are handled using try/catch.
// 6. This is a front-end demonstration only.
// 7. Server-side validation would be required if
//    the application later stores or processes data.
