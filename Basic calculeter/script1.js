const buttons = document.querySelectorAll('.btn');
const display = document.getElementById('display');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.dataset.value;
        if (value) {
            display.value += value;
        }
    });
});

document.getElementById('clear').addEventListener('click', () => {
    display.value = '';
});

document.getElementById('equals').addEventListener('click', () => {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = 'Error';
    }
});

