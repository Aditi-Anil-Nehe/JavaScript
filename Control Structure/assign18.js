
const prompt = require("prompt-sync")();

function program1() {
    let num1 = parseFloat(prompt("Enter a number: "));
    if (num1 > 0) console.log("Positive");
    else if (num1 < 0) console.log("Negative");
    else console.log("Zero");
}

function program2() {
    let num2 = parseInt(prompt("Enter a number for multiplication table: "));
    for (let i = 1; i <= 10; i++) {
        console.log(`${num2} x ${i} = ${num2 * i}`);
    }
}

function program3() {
    let randomNum = Math.floor(Math.random() * 10) + 1;
    let guess;
    while (guess != randomNum) {
        guess = parseInt(prompt("Guess a number between 1 and 10: "));
    }
    console.log("Correct!");
}

function program4() {
    for (let i = 1; i <= 10; i++) {
        if (i % 2 === 0) console.log(i);
    }
}

function program5() {
    let num5 = parseInt(prompt("Enter a number: "));
    let sum5 = 0;
    do {
        sum5 += num5 % 10;
        num5 = Math.floor(num5 / 10);
    } while (num5 > 0);
    console.log("Sum of digits:", sum5);
}

function program6() {
    for (let i = 1; i <= 50; i++) {
        if (i % 15 === 0) console.log("FizzBuzz");
        else if (i % 3 === 0) console.log("Fizz");
        else if (i % 5 === 0) console.log("Buzz");
        else console.log(i);
    }
}

function program7() {
    let num7 = parseInt(prompt("Enter a number: "));
    let prime = true;
    for (let i = 2; i <= Math.sqrt(num7); i++) {
        if (num7 % i === 0) {
            prime = false;
            break;
        }
    }
    console.log(prime && num7 > 1 ? "Prime" : "Not Prime");
}

function program8() {
    let rows8 = parseInt(prompt("Enter rows for star pattern: "));
    for (let i = 1; i <= rows8; i++) {
        console.log("*".repeat(i));
    }
}

function program9() {
    let a = parseFloat(prompt("Enter first number: "));
    let b = parseFloat(prompt("Enter second number: "));
    let c = parseFloat(prompt("Enter third number: "));
    console.log("Largest:", Math.max(a, b, c));
}

function program10() {
    let str10 = prompt("Enter a string: ").toLowerCase();
    let reversed10 = str10.split("").reverse().join("");
    console.log(str10 === reversed10 ? "Palindrome" : "Not Palindrome");
}

function program11() {
    let str11 = prompt("Enter a string: ").toLowerCase();
    let vowels = "aeiou";
    let vCount = 0, cCount = 0;
    for (let ch of str11) {
        if (/[a-z]/.test(ch)) {
            if (vowels.includes(ch)) vCount++;
            else cCount++;
        }
    }
    console.log("Vowels:", vCount, "Consonants:", cCount);
}

function program12() {
    let num12 = parseInt(prompt("Enter a number: "));
    let rev12 = 0;
    while (num12 > 0) {
        rev12 = rev12 * 10 + (num12 % 10);
        num12 = Math.floor(num12 / 10);
    }
    console.log("Reversed:", rev12);
}

function program13() {
    let sumOdd = 0, sumEven = 0;
    for (let i = 1; i <= 100; i++) {
        if (i % 2 === 0) sumEven += i;
        else sumOdd += i;
    }
    console.log("Sum Even:", sumEven, "Sum Odd:", sumOdd);
}

function program14() {
    let num14 = parseInt(prompt("Enter a number: "));
    let fact = 1, i14 = 1;
    while (i14 <= num14) {
        fact *= i14;
        i14++;
    }
    console.log("Factorial:", fact);
}

function program15() {
    let n15 = parseInt(prompt("How many numbers? "));
    let sum15 = 0;
    for (let i = 1; i <= n15; i++) {
        sum15 += parseFloat(prompt(`Enter number ${i}: `));
    }
    console.log("Average:", sum15 / n15);
}

function program16() {
    let year = parseInt(prompt("Enter year: "));
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0))
        console.log("Leap Year");
    else console.log("Not Leap Year");
}

function program17() {
    let num17 = parseInt(prompt("Enter a number: "));
    let divisors = [];
    for (let i = 1; i <= num17; i++) {
        if (num17 % i === 0) divisors.push(i);
    }
    console.log("Divisors:", divisors);
}

function program18() {
    let n18 = parseInt(prompt("Enter number of terms: "));
    let fib = [0, 1];
    for (let i = 2; i < n18; i++) {
        fib.push(fib[i - 1] + fib[i - 2]);
    }
    console.log("Fibonacci:", fib.slice(0, n18));
}

function program19() {
    let num19 = parseInt(prompt("Enter a number: "));
    let str19 = num19.toString();
    let power = str19.length;
    let sum19 = 0;
    for (let digit of str19) {
        sum19 += Math.pow(parseInt(digit), power);
    }
    console.log(sum19 === num19 ? "Armstrong" : "Not Armstrong");
}

function program20() {
    let rows20 = parseInt(prompt("Enter number of rows for pyramid: "));
    for (let i = 1; i <= rows20; i++) {
        console.log(" ".repeat(rows20 - i) + (i.toString() + " ").repeat(i));
    }
}

// ---------------- Menu ----------------
while (true) {
    console.log("\n--- MENU ---");
    console.log("1. Number checker");
    console.log("2. Multiplication table");
    console.log("3. Number Guessing Game");
    console.log("4. Print even numbers");
    console.log("5. Sum of digits");
    console.log("6. FizzBuzz");
    console.log("7. Prime checker");
    console.log("8. Star pattern");
    console.log("9. Largest of 3 numbers");
    console.log("10. Palindrome checker");
    console.log("11. Count vowels & consonants");
    console.log("12. Reverse a number");
    console.log("13. Sum of odd & even numbers");
    console.log("14. Factorial");
    console.log("15. Average of N numbers");
    console.log("16. Leap year checker");
    console.log("17. Find divisors");
    console.log("18. Fibonacci sequence");
    console.log("19. Armstrong number checker");
    console.log("20. Number pyramid");
    console.log("0. Exit");

    let choice = parseInt(prompt("Enter your choice: "));
    switch (choice) {
        case 1: program1(); break;
        case 2: program2(); break;
        case 3: program3(); break;
        case 4: program4(); break;
        case 5: program5(); break;
        case 6: program6(); break;
        case 7: program7(); break;
        case 8: program8(); break;
        case 9: program9(); break;
        case 10: program10(); break;
        case 11: program11(); break;
        case 12: program12(); break;
        case 13: program13(); break;
        case 14: program14(); break;
        case 15: program15(); break;
        case 16: program16(); break;
        case 17: program17(); break;
        case 18: program18(); break;
        case 19: program19(); break;
        case 20: program20(); break;
        case 0: console.log("Exiting..."); process.exit();
        default: console.log("Invalid choice!");
    }
}
