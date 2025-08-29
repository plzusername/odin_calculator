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
    if(!currentNumber.value.includes('.') && currentNumber.value.length < 22){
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
    if (currentNumber.value == '') return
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
    currentNumber.value = operateArithmatic(previousNumber.value, currentNumber.value, operator)
    previousNumber.value = ''
}