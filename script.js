document.addEventListener("DOMContentLoaded", function() {
    let paragraphs = document.getElementsByClassName("line"); // Get all elements with class 'line'

    for (let i = 0; i < paragraphs.length; i++) {
        let text = paragraphs[i].innerHTML; // Store original text

        // Regular Expression to find vowels
        let highlightedText = text.replace(/[aeiouAEIOU]/g, '<b style="color: red;">$&</b>');

        // Replace original text with highlighted vowels
        paragraphs[i].innerHTML = highlightedText;
    }
});


