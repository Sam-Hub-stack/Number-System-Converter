// Get all input elements for easy access
const decimalInput = document.getElementById('decimal');
const binaryInput = document.getElementById('binary');
const octalInput = document.getElementById('octal');
const hexInput = document.getElementById('hexadecimal');
const errorMessage = document.getElementById('error-message');

// Array of all input elements
const allInputs = [decimalInput, binaryInput, octalInput, hexInput];

/**
 * Converts a number from a source base to all other bases.
 * @param {HTMLInputElement} sourceElement The input field that triggered the conversion.
 */
function convertNumber(sourceElement) {
    const inputValue = sourceElement.value.trim();
    const sourceBase = parseInt(sourceElement.dataset.base);
    
    // Clear previous error message
    errorMessage.textContent = '';
    
    // If the input is empty, clear all other fields and stop.
    if (inputValue === '') {
        allInputs.forEach(input => {
            if (input !== sourceElement) {
                input.value = '';
            }
        });
        return;
    }

    // 1. Convert the input value from its base (radix) to a Decimal (Base 10) integer.
    // parseInt(string, radix) is the key function here.
    const decimalNumber = parseInt(inputValue, sourceBase);

    // 2. Check for invalid input (e.g., trying to enter '2' in a binary field)
    if (isNaN(decimalNumber)) {
        errorMessage.textContent = `Invalid input for Base ${sourceBase}. Please check your number.`;
        // Clear all fields to prevent confusing results
        allInputs.forEach(input => input.value = '');
        // Restore only the currently focused input to show the user what they typed
        sourceElement.value = inputValue; 
        return;
    }
    
    // 3. Convert the decimal number to the target bases and update the other fields.
    // Number.toString(radix) is the key function here.
    
    allInputs.forEach(targetElement => {
        // Skip the source element since it already has the value
        if (targetElement === sourceElement) {
            return;
        }

        const targetBase = parseInt(targetElement.dataset.base);

        // toString(radix) converts the number to a string in the specified base.
        const convertedValue = decimalNumber.toString(targetBase).toUpperCase();
        
        targetElement.value = convertedValue;
    });
}