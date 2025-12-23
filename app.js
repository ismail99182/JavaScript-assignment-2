// Question 1 — classify age
const ageInput = prompt("Enter your age:");
const age = Number(ageInput);

if (isNaN(age) || age < 0) {
    console.log("Invalid input");
} else if (age <= 12) {
    console.log("Child");
} else if (age <= 19) {
    console.log("Teenager");
} else if (age <= 59) {
    console.log("Adult");
} else {
    console.log("Senior citizen");
}

// Question 2 — even or odd
const evenOddInput = prompt("Enter a number to check even/odd:");
const num1 = Number(evenOddInput);

if (isNaN(num1)) {
    console.log("Error: not a number");
} else if (num1 % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}

// Question 3 — positive, negative, or zero
const signInput = prompt("Enter a number to check sign:");
const num2 = Number(signInput);

if (isNaN(num2)) {
    console.log("Invalid input");
} else if (num2 > 0) {
    console.log("Positive");
} else if (num2 < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}

// Question 4 — largest of three numbers
            let letter = prompt("Enter a single letter:");
            if (letter === null || letter === "") {
                alert("Invalid Input");
            }
            else if (letter.length !== 1) {
                alert("Invalid Input");
            }
            else if (
                (letter >= 'a' && letter <= 'z') ||
                (letter >= 'A' && letter <= 'Z')
            ) {
                if (
                    letter === 'a' || letter === 'e' || letter === 'i' ||
                    letter === 'o' || letter === 'u' ||
                    letter === 'A' || letter === 'E' || letter === 'I' ||
                    letter === 'O' || letter === 'U'
                ) {
                    alert("It is a Vowel");
                } else {
                    alert("It is a Consonant");
                }
            }
            else {
                alert("Invalid Input");
            }
        // Question 5 — vowel or consonant
        
    let latter = prompt("Enter a single letter:");

    if (latter === null || latter === "") {
        alert("Invalid Input");
    } 
    else if (latter.length !== 1) {
        alert("Invalid Input");
    } 
    else if (
        (latter >= 'a' && latter <= 'z') ||
        (latter >= 'A' && latter <= 'Z')
    ) {
        if (
            latter === 'a' || latter === 'e' || latter === 'i' ||
            latter === 'o' || latter === 'u' ||
            latter === 'A' || latter === 'E' || latter === 'I' ||
            latter === 'O' || latter === 'U'
        ) {
            alert("Vowel");
        } else {
            alert("Consonant");
        }
    } 
    else {
        alert("Invalid Input");
    }

