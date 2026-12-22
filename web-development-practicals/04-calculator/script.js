const firstInput = document.getElementById('num1');
const secondInput = document.getElementById('num2');
const result = document.getElementById('result');

document.querySelectorAll('button[data-operation]').forEach((button) => {
  button.addEventListener('click', () => {
    const first = Number(firstInput.value);
    const second = Number(secondInput.value);

    if (firstInput.value.trim() === '' || secondInput.value.trim() === '') {
      result.textContent = 'Please enter both numbers.';
      return;
    }

    let answer;
    switch (button.dataset.operation) {
      case 'add': answer = first + second; break;
      case 'subtract': answer = first - second; break;
      case 'multiply': answer = first * second; break;
      case 'divide':
        if (second === 0) {
          result.textContent = 'Cannot divide by zero.';
          return;
        }
        answer = first / second;
        break;
    }
    result.textContent = `Result: ${answer}`;
  });
});
