.const form = document.getElementById('regForm');
const alertBox = document.getElementById('alertBox');

function showCustomAlert(message) {
  alertBox.textContent = message;
  alertBox.style.display = 'block';
  setTimeout(() => {
    alertBox.style.display = 'none';
  }, 3000);
}

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const domain = document.getElementById('domain').value;

  // Basic checks without regex
  if (!name || !email || !phone || !domain) {
    showCustomAlert("⚠️ All fields are required.");
    return;
  }

  if (name.length < 3 || !isAlphabetic(name)) {
    showCustomAlert("⚠️ Name must be at least 3 characters and contain only letters and spaces.");
    return;
  }

  if (!email.includes("@") || !email.includes(".") || email.startsWith("@") || email.endsWith("@")) {
    showCustomAlert("⚠️ Invalid email format.");
    return;
  }

  if (phone.length !== 10 || !phone.startsWith("6") && !phone.startsWith("7") && !phone.startsWith("8") && !phone.startsWith("9") || isNaN(phone)) {
    showCustomAlert("⚠️ Phone number must start with 6-9 and contain 10 digits.");
    return;
  }

  showCustomAlert(`✅ Hello ${name}, you've registered as ${domain}.`);
  form.reset();
});

// Helper function to allow only letters and spaces in the name
function isAlphabetic(str) {
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (!(ch >= 'A' && ch <= 'Z') && !(ch >= 'a' && ch <= 'z') && ch !== ' ') {
      return false;
    }
  }
  return true;
}
