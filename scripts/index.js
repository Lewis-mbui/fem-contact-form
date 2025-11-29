// DOM COMPONENTS
const contactForm = document.querySelector('.contact-form');
const generalRadio = document.getElementById('general');
const supportRadio = document.getElementById('support');
const consentCheckbox = document.getElementById('consent');

const textInputs = {
  firstNameInput: document.getElementById('first-name'),
  lastNameInput: document.getElementById('last-name'),
  emailInput: document.getElementById('email'),
  messageTextArea: document.getElementById('message')
}

// UTILITY FUNCTIONS
function showError(elem, message) {
  const formControlDiv = elem.closest('.js-form-control');
  console.log(formControlDiv);
  const errorTag = formControlDiv.querySelector('.js-error-message');
  formControlDiv.classList.add('error');
  errorTag.innerText = message;
}

function removeError(elem) {
  const formControlDiv = elem.closest('.js-form-control');
  const errorTag = formControlDiv.querySelector('.js-error-message');
  formControlDiv.classList.remove('error');
  errorTag.innerText = '';
}


// VALIDATION FUNCTIONS
function checkRequiredFields() {
  Object.values(textInputs).forEach((textInput) => {
    if (textInput.value === '' || textInput.value === null)
      showError(textInput, 'This field is required.')
    else removeError(textInput);
  });

  if (!consentCheckbox.checked)
    showError(consentCheckbox, 'To submit this form, please consent to being contacted');
  else removeError(consentCheckbox);

  if (!supportRadio.checked && !generalRadio.checked)
    showError(supportRadio, 'Please select a query type');
  else removeError(supportRadio);
}

function checkEmail() {
  const email = textInputs.emailInput.value.trim();
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!regex.test(email))
    showError(textInputs.emailInput, 'Please enter a valid email address');
  else removeError(textInputs.emailInput);
}


// EVENT LISTENER
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  console.log('clicked')

  checkRequiredFields();
  checkEmail();

  const allFieldsValid = Array.from(document.querySelectorAll('.js-form-control'))
    .every((formControl) => {
      return(!formControl.classList.contains('error'));
    });

  if (allFieldsValid) {
    console.log('all fields valid');
    contactForm.reset();
    contactForm.classList.add('success');
    setTimeout(() => {
      contactForm.classList.remove('success');
    }, 3000)
  } else return;
});