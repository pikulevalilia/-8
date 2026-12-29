const jsForm = document.getElementById('jsForm');
const formResult = document.getElementById('formResult');

jsForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const nameInput = document.getElementById('subName');
  const emailInput = document.getElementById('subEmail');
  const teamInput = document.getElementById('subTeam');
  const planSelect = document.getElementById('subPlan');

  const errName = document.getElementById('errName');
  const errEmail = document.getElementById('errEmail');
  const errTeam = document.getElementById('errTeam');
  const errPlan = document.getElementById('errPlan');

  [nameInput, emailInput, teamInput, planSelect].forEach((el) => el.classList.remove('input-error'));
  [errName, errEmail, errTeam, errPlan].forEach((el) => (el.textContent = ''));

  let isValid = true;

  const nameVal = nameInput.value.trim();
  if (nameVal.length < 2) {
    errName.textContent = 'Введите имя не короче 2 символов.';
    nameInput.classList.add('input-error');
    isValid = false;
  }

  const emailVal = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailVal)) {
    errEmail.textContent = 'Введите корректный e-mail.';
    emailInput.classList.add('input-error');
    isValid = false;
  }

  const teamVal = Number(teamInput.value);
  if (!teamInput.value || Number.isNaN(teamVal) || teamVal < 1 || teamVal > 500) {
    errTeam.textContent = 'Укажите число от 1 до 500.';
    teamInput.classList.add('input-error');
    isValid = false;
  }

  const planVal = planSelect.value;
  if (!planVal) {
    errPlan.textContent = 'Выберите тариф из списка.';
    planSelect.classList.add('input-error');
    isValid = false;
  }

  if (!isValid) {
    formResult.style.display = 'none';
    return;
  }

  formResult.style.display = 'block';
  formResult.innerHTML = `
    <strong>Данные отправлены:</strong><br>
    Имя: ${nameVal}<br>
    E-mail: ${emailVal}<br>
    Размер команды: ${teamVal}<br>
    Тариф: ${planVal}
  `;
});

const heroBlock = document.getElementById('heroBlock');
const toggleHeroStyleBtn = document.getElementById('toggleHeroStyleBtn');
let heroAltTheme = false;

toggleHeroStyleBtn.addEventListener('click', function () {
  heroAltTheme = !heroAltTheme;
  if (heroAltTheme) {
    heroBlock.style.background = 'linear-gradient(135deg, #2b2d42 0%, #3d5a80 100%)';
    heroBlock.style.boxShadow = 'inset 0 -6px 0 #fdd835';
  } else {
    heroBlock.style.background = 'linear-gradient(135deg, #5c76e8 0%, #4895ef 100%)';
    heroBlock.style.boxShadow = 'none';
  }
});

const featuresRow = document.querySelector('.features-row');
const toggleFeaturesBtn = document.getElementById('toggleFeaturesBtn');
let cardsHidden = false;

toggleFeaturesBtn.addEventListener('click', function () {
  cardsHidden = !cardsHidden;
  featuresRow.style.display = cardsHidden ? 'none' : 'flex';
  toggleFeaturesBtn.textContent = cardsHidden ? 'Показать карточки' : 'Скрыть/показать карточки';
});