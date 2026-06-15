// Seleção dos elementos do HTML
const passwordDisplay = document.getElementById('password-display');
const copyBtn = document.getElementById('copy-btn');
const lengthSlider = document.getElementById('length-slider');
const lengthVal = document.getElementById('length-val');

const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateBtn = document.getElementById('generate-btn');

// Atualiza o número do comprimento na tela dinamicamente
lengthSlider.addEventListener('input', (e) => {
    lengthVal.innerText = e.target.value;
});

// Dicionários de caracteres
const randomFunc = {
    lower: () => String.fromCharCode(Math.floor(Math.random() * 26) + 97),
    upper: () => String.fromCharCode(Math.floor(Math.random() * 26) + 65),
    number: () => String.fromCharCode(Math.floor(Math.random() * 10) + 48),
    symbol: () => {
        const symbols = '!@#$%^&*(){}[]=<>/,.';
        return symbols[Math.floor(Math.random() * symbols.length)];
    }
};

// Evento do botão de gerar
generateBtn.addEventListener('click', () => {
    const length = +lengthSlider.value;
    const hasLower = lowercaseEl.checked;
    const hasUpper = uppercaseEl.checked;
    const hasNumber = numbersEl.checked;
    const hasSymbol = symbolsEl.checked;

    passwordDisplay.innerText = generatePassword(hasLower, hasUpper, hasNumber, hasSymbol, length);
});

// Função que monta a senha
function generatePassword(lower, upper, number, symbol, length) {
    let generatedPassword = '';
    const typesCount = lower + upper + number + symbol;
    const typesArr = [{ lower }, { upper }, { number }, { symbol }].filter(item => Object.values(item)[0]);

    if (typesCount === 0) return 'Selecione uma opção!';

    for (let i = 0; i < length; i += typesCount) {
        typesArr.forEach(type => {
            const funcName = Object.keys(type)[0];
            generatedPassword += randomFunc[funcName]();
        });
    }

    return generatedPassword.slice(0, length);
}

// Evento de copiar para a área de transferência
copyBtn.addEventListener('click', () => {
    const password = passwordDisplay.innerText;
    if (password === 'Selecione uma opção!' || password === '') return;

    navigator.clipboard.writeText(password);
    
    // Feedback visual rápido de copiado
    const originalIcon = copyBtn.innerHTML;
    copyBtn.innerHTML = '<i class="fa-solid fa-check" style="color: #34d399;"></i>';
    setTimeout(() => {
        copyBtn.innerHTML = originalIcon;
    }, 1500);
});