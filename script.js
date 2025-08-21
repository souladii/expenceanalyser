const btnIngredients = document.getElementById('toggle-ingredients');
const btnSteps = document.getElementById('toggle-steps');
const btnStart = document.getElementById('start-cooking');
const ingredients = document.getElementById('ingredients');
const steps = document.getElementById('steps');
const nextStepBtn = document.getElementById('next-step');
const progressBar = document.getElementById('progress-bar');

let currentStep = 0;

btnIngredients.addEventListener('click', () => {
  ingredients.classList.toggle('hidden');
  btnIngredients.textContent = ingredients.classList.contains('hidden') ? 'Show Ingredients' : 'Hide Ingredients';
});

btnSteps.addEventListener('click', () => {
  steps.classList.toggle('hidden');
  btnSteps.textContent = steps.classList.contains('hidden') ? 'Show Steps' : 'Hide Steps';
});

btnStart.addEventListener('click', () => {
  steps.classList.remove('hidden');
  currentStep = 1;
  highlightStep();
  nextStepBtn.classList.remove('hidden');
});

nextStepBtn.addEventListener('click', () => {
  currentStep++;
  highlightStep();
});

function highlightStep() {
  const allSteps = steps.querySelectorAll('ol li');
  allSteps.forEach((li, i) => {
    li.style.fontWeight = (i + 1 === currentStep) ? 'bold' : 'normal';
    li.style.color = (i + 1 === currentStep) ? '#6a5acd' : '#000';
  });
  const progressPercent = ((currentStep - 1) / allSteps.length) * 100;
  progressBar.style.width = `${progressPercent}%`;

  if (currentStep > allSteps.length) {
    nextStepBtn.classList.add('hidden');
    progressBar.style.width = `100%`;
  }
}
