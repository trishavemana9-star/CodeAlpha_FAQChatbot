function sendMessage() {
    const input = document.getElementById("userInput");
    const chatBox = document.getElementById("chat-box");

    const userText = input.value.trim();

    if (userText === "") {
        return;
    }

    // Show user message
    chatBox.innerHTML += '<div class="user-message">' + userText + '</div>';

    let reply = "";

    const question = userText.toLowerCase();

    if (question.includes("html")) {
        reply = "HTML stands for HyperText Markup Language. It is used to create the structure of web pages.";
    } 
    else if (question.includes("css")) {
        reply = "CSS stands for Cascading Style Sheets. It is used to style web pages.";
    } 
    else if (question.includes("javascript") || question.includes("js")) {
        reply = "JavaScript is a programming language used to make web pages interactive.";
    } 
    else if (question.includes("codealpha")) {
        reply = "CodeAlpha is an internship platform that provides project-based learning opportunities.";
    } 
    else if (question.includes("ai")) {
        reply = "Artificial Intelligence enables computers to perform tasks that normally require human intelligence.";
    } 
    else if (question.includes("project") || question.includes("submit")) {
        reply = "Upload your project to GitHub and submit the repository link according to the internship instructions.";
    } 
    else {
        reply = "Sorry, I don't have an answer for that question.";
    }

    // Show bot reply
    chatBox.innerHTML += '<div class="bot-message">' + reply + '</div>';

    chatBox.scrollTop = chatBox.scrollHeight;
    input.value = "";
}
