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


console.log(calculateTotalCost(7,2.34,4.82))