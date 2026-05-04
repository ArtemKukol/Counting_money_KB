function formatNumber(num) {
	return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function parseNumber(str) {
	return Number(str.replace(/\s/g, '')) || 0;
}

const cards = document.querySelectorAll('.card');
const totalSumEl = document.getElementById('total-sum');
const deviationEl = document.getElementById('deviation');
const controlSumInput = document.getElementById('control-sum');

function calculate() {
	let total = 0;

	cards.forEach(card => {
		const value = Number(card.dataset.value);
		const input = card.querySelector('.count');
		const sumEl = card.querySelector('.card-total span');

		const count = parseNumber(input.value);
		const sum = count * value;

		sumEl.textContent = formatNumber(sum);
		total += sum;
	});

	totalSumEl.textContent = formatNumber(total);

	const control = parseNumber(controlSumInput.value);
	deviationEl.textContent = formatNumber(total - control);
}

// 📱 автоформат при вводе
document.addEventListener('input', e => {
	if (e.target.classList.contains('count') || e.target.id === 'control-sum') {
		const cursorPosition = e.target.selectionStart;

		let value = e.target.value.replace(/\D/g, '');
		e.target.value = formatNumber(value);

		// попытка сохранить курсор
		e.target.setSelectionRange(cursorPosition, cursorPosition);
	}

	calculate();
});
