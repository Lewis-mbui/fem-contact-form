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


// VALIDATION FUNCTIONS
function checkRequiredFields() {
  Object.values(textInputs).forEach((textInput) => {
    if (textInput.value === '' || textInput.value === null) {
      console.log('empty input');
      showError(textInput, 'This field is required.')
    }
  });

  if (!consentCheckbox.checked) {
    console.log('checkbox not checked');
    showError(consentCheckbox, 'To submit this form, please consent to being contacted');
  }

  if (!supportRadio.checked && !generalRadio.checked) {
    console.log('radio not checked');
    showError(supportRadio, 'Please select a query type');
  }
}


// EVENT LISTENER
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  console.log('clicked')

  checkRequiredFields()
});