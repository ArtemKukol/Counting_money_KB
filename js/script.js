const values = [5000, 2000, 1000, 500, 200, 100, 50, 10, 5, 2, 1];

const container = document.getElementById('bill-cards');
const totalSumEl = document.getElementById('total-sum');
const deviationEl = document.getElementById('deviation');
const controlSumInput = document.getElementById('control-sum');

/* 🔢 формат */
function formatNumber(num) {
	return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function parseNumber(str) {
	return Number(str.replace(/\s/g, '')) || 0;
}

/* 🎨 создание карточек */
values.forEach((val, i) => {
	const card = document.createElement('div');
	card.className = 'card';
	card.style.animationDelay = `${i * 0.05}s`;

	card.innerHTML = `
    <div class="card-row">
      <span class="label">${val} ₽</span>
      <input type="text" class="count" inputmode="numeric" placeholder="Количество">
    </div>
    <div class="card-total">Сумма: <span>0</span> ₽</div>
  `;

	card.dataset.value = val;
	container.appendChild(card);
});

const cards = document.querySelectorAll('.card');

/* ✨ анимация обновления */
function animate(el) {
	el.classList.add('updated');
	setTimeout(() => el.classList.remove('updated'), 200);
}

/* 🧮 расчёт */
function calculate() {
	let total = 0;

	cards.forEach(card => {
		const value = Number(card.dataset.value);
		const input = card.querySelector('.count');
		const sumEl = card.querySelector('.card-total span');

		const count = parseNumber(input.value);
		const sum = count * value;

		const formatted = formatNumber(sum);

		if (sumEl.textContent !== formatted) {
			sumEl.textContent = formatted;
			animate(sumEl);
		}

		total += sum;
	});

	const formattedTotal = formatNumber(total);

	if (totalSumEl.textContent !== formattedTotal) {
		totalSumEl.textContent = formattedTotal;
		animate(totalSumEl);
	}

	const control = parseNumber(controlSumInput.value);
	const deviation = total - control;

	const formattedDev = formatNumber(deviation);

	if (deviationEl.textContent !== formattedDev) {
		deviationEl.textContent = formattedDev;
		animate(deviationEl);
	}
}

/* 📱 ввод + формат */
document.addEventListener('input', e => {
	if (e.target.matches('.count, #control-sum')) {
		let val = e.target.value.replace(/\D/g, '');
		e.target.value = formatNumber(val);
	}

	calculate();
});
