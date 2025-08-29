const currentNumber = {value: ''}
const previousNumber = {value: ''}

let operator = '';

function operateArithmatic(num1, num2, operator){
    num1 = parseFloat(num1)
    num2 = parseFloat(num2)

    if(num2 == 0 && operator =='/'){
        return 'ERROR'
    }

    if(operator == '/') return num1 / num2
    if(operator == '*') return num1 * num2
    if(operator == '+') return num1 + num2
    if(operator == '-') return num1 - num2
}

function clear(){
    currentNumber.value = ''
    previousNumber.value = ''
    operator = ''
}

function removeDigit(){
    currentNumber.value = currentNumber.value.slice(0, -1)
}

function addDigit(digit){
    if(currentNumber.value.length < 23){
        currentNumber.value += digit
    }
}

function setOperator(operatorInput){
    operator = operatorInput
}

function addDecimal(){
    if(currentNumber.value.length == 0){
        addDigit('0')
    }
    if(!currentNumber.value.includes('.')){
        addDigit('.')
    }
}

function addZero(){
    if(!(currentNumber.value.length == 0)){
        addDigit('0')
    }
}

function evaluate(){
    if (previousNumber.value == '' || currentNumber.value == '') return
    changeCurrentNumberEquals()
    operator = ''
    handleDivideByZero()
}

function handleDivideByZero(){
    if(currentNumber.value == 'ERROR' || previousNumber.value == 'ERROR'){
        currentNumber.value = ''
        previousNumber.value = ''
        operator = ''
    }
}

function selectOperator(operatorInput){
    if (currentNumber.value == ''){
        setOperator(operator)
        return
    }
    changeCurrentNumber()
    setOperator(operatorInput)
    handleDivideByZero()
}

function changeCurrentNumber(){
    const currentNumberValue = currentNumber.value
    previousNumber.value = previousNumber.value ? operateArithmatic(previousNumber.value, currentNumber.value, operator) : currentNumberValue
    currentNumber.value = ''
}

function changeCurrentNumberEquals(){
    currentNumber.value = operateArithmatic(previousNumber.value, currentNumber.value, operator).toString()
    previousNumber.value = ''
}

const numberButton = document.querySelectorAll('.number-button')
const operatorButton = document.querySelectorAll('.operator-button')
const equalButton = document.querySelector('.equal-button')
const backSpaceButton = document.querySelector('.backspace')
const clearButton = document.querySelector('.clear')
const displayText = document.querySelector('.display-text')

function renderNumber(number){
    displayText.textContent = number.value
    if(number.value == ''){
        displayText.textContent = '0'
    }
}

function clickNumButton(event){
    const elementID = event.target.id
    if(elementID == 'decimal'){
        addDecimal()
    }
    if(elementID == '0'){
        addZero()
    }
    if(Number.isInteger(+elementID) && +elementID != 0){
        addDigit(+elementID)
    }

    renderNumber(currentNumber)
}

function clickOperatorBUtton(event){
    const elementID = event.target.id
    switch (elementID){
        case 'divide':
            operator = '/'
            break
        case 'multiply':
            operator = '*'
            break
        case 'subtract':
            operator = '-'
            break
        case 'add':
            operator = '+'
            break

    }
    selectOperator(operator)
    renderNumber(previousNumber)

}

numberButton.forEach(button => {
    button.addEventListener('click', event=>{
        clickNumButton(event)
    })
})

backSpaceButton.addEventListener('click', ()=>{
    removeDigit()
    renderNumber(currentNumber)
})

clearButton.addEventListener('click', ()=>{
    clear()
    renderNumber(currentNumber)
})

operatorButton.forEach(button => {
    button.addEventListener('click', event=>{
        clickOperatorBUtton(event)
    })
})

equalButton.addEventListener('click', ()=>{
    evaluate()
    renderNumber(currentNumber)
})