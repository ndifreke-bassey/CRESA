const notifyButton = document.getElementById("notify-button");
const emailInput = document.getElementById("email");

if (notifyButton && emailInput) {
  const submitNotificationRequest = () => {
    const emailValue = emailInput.value.trim();

    if (!emailValue || !emailInput.checkValidity()) {
      alert("Please enter a valid email address.");
      emailInput.focus();
      return;
    }

    alert(`You will be notified at ${emailValue} when updates are available.`);
    emailInput.value = "";
  };

  notifyButton.addEventListener("click", submitNotificationRequest);
  emailInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      submitNotificationRequest();
    }
  });
}
