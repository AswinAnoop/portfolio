// NAVBAR TOGGLE
let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
  menuIcon.classList.toggle("bx-x");
  navbar.classList.toggle("active");
};

// EMAILJS INIT
(function () {
  emailjs.init("SZkfeDgRw8xRuAiU7");
})();

const form = document.getElementById("contact-form");
const message = document.getElementById("form-message");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  message.innerHTML = "Sending...";
  message.style.color = "white";

  emailjs.sendForm("service_5zkxcxq", "template_hmm8pep", this).then(
    function () {
      message.innerHTML = "✅ Message sent successfully!";
      message.style.color = "lime";
      form.reset();
    },
    function (error) {
      message.innerHTML = "❌ Failed to send message.";
      message.style.color = "red";
      console.log(error);
    },
  );
});
// READ MORE BUTTON
const readMoreBtn = document.getElementById("read-more-btn");
const moreText = document.getElementById("more-text");

if (readMoreBtn && moreText) {
  readMoreBtn.addEventListener("click", function () {
    if (moreText.style.display === "none" || moreText.style.display === "") {
      moreText.style.display = "inline";
      readMoreBtn.textContent = "Read Less";
    } else {
      moreText.style.display = "none";
      readMoreBtn.textContent = "Read More";
    }
  });
}
