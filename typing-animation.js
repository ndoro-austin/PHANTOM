// Typewriter Animation for Text Elements
document.addEventListener("DOMContentLoaded", function () {
  const typingElements = document.querySelectorAll(
    "[data-aos] p, [data-aos] h1, [data-aos] h2, [data-aos] span.service-tag, [data-aos] .tagline, [data-aos] .profile-name, [data-aos] .brand-line",
  );

  let delayCounter = 0;

  typingElements.forEach((element) => {
    const originalText = element.innerText;
    const delay = delayCounter * 100; // 100ms delay between each element
    delayCounter++;

    // Store original text and clear element
    element.setAttribute("data-original-text", originalText);
    element.innerText = "";

    // Set up the typing animation with delay
    setTimeout(() => {
      typeText(element, originalText, 50); // 50ms per character
    }, delay);
  });

  function typeText(element, text, speed) {
    let index = 0;
    element.innerText = "";

    function type() {
      if (index < text.length) {
        element.innerText += text.charAt(index);
        index++;
        setTimeout(type, speed);
      }
    }

    type();
  }
});
