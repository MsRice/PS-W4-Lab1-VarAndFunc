// Task 1 : Flexible String Manipulation with Functions

function listValidation(){
    const first_name = document.getElementById('first_name')
    const last_name = document.getElementById('last_name')

    event.preventDefault();
    
    if(first_name.value === '' ||  last_name.value === ''){
        alert('Please complete the full form!')  
        return "Invalid name input."
    }

    addToList(
        first_name.value ,last_name.value
    )
    
    
}


function addToList(first_name , last_name){

    console.log(first_name, last_name);
    console.log(first_name.charAt(0).toUpperCase() + first_name.slice(1))
    console.log(last_name.charAt(0).toUpperCase() + last_name.slice(1))
    
    // Task completed, might add it to a list to the browers later!

}

// Task 2 : Mathematical Operations with Multiple Parameters

function calculateTotalCost( price , quantity ,taxRate){
    if(typeof price !== 'number' || typeof quantity !== 'number' || typeof taxRate !== 'number'){
        return 'Invalid Input'
    }
    const totalCost = (price * quantity) * (1 + taxRate)

    return totalCost

}


// console.log(calculateTotalCost(7,2.34,4.82)) // 95.3316
// console.log(calculateTotalCost(7,2.34,'word')) //Invalid Input

// Task 3 : Functions with Conditional Logic

function checkEligibility(age , isEmployed){
    if(age >= 19){
        if(isEmployed){
            return 'Eligible'
        }else {
            return "Conditionally Eligible"
        }
    }
    return 'Not Eligible'
}

// console.log(checkEligibility(17 , true)); // Not Eligible
// console.log(checkEligibility(19 , true)); // Eligible
// console.log(checkEligibility(21 , false)); // Conditionally Eligible


//  Task 4 : Refactoring for Reusability

function calculateTotalCost_discount( price , quantity ,taxRate , discountPercentage = 0){
    if(typeof price !== 'number' || typeof quantity !== 'number' || typeof taxRate !== 'number'){
        return 'Invalid Input'
    }

    if(!discountPercentage){
        const totalCost = (price * quantity) * (1 + taxRate)
        return totalCost
        
    }
    const totalCost_discounted = ((price - (price *(1/discountPercentage))) * quantity) * (1 + taxRate)
    return totalCost_discounted



}

console.log(calculateTotalCost_discount(7,2.34,4.82)) // 95.3316 -- Same no change
console.log(calculateTotalCost_discount(7,2.34,4.82 , 10)) // 95.3316 -- with 10% discount
console.log(calculateTotalCost_discount(7,2.34,'word')) //Invalid Input -- Same no change