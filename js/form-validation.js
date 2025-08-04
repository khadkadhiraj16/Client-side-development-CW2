document.getElementById('contactForm').addEventListener('submit', function(event) {
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const message = document.getElementById('message');

  if (!name.value || !email.value || !message.value) {
    alert('Please fill in all fields.');
    event.preventDefault();
  }
});
