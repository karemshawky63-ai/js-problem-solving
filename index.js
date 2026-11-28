/*1
 */
var name = prompt() 
var age = Number(prompt()) // 20
var year = 2026 - age // 2006
console.log(`Hello ${name}! You are ${age} years old and you were born around ${year}`)



/**2 */

var egp = Number(prompt())
var usd = (egp / 47.22).toFixed(2)
var eur = (egp / 54.35).toFixed(2)
var GBP = (egp / 61.95).toFixed(2)

console.log(`${egp} EGP = $${usd} USD, €${eur} EUR, £${GBP} GBP`)


/**3 */
var x= Number(prompt())
if(x%2==0){
    console.log(`${x} is an even number`);
    
}
else{
    console.log(`${x} is an odd number`)
}


/**4 */
var hour =Number(prompt())
if(hour>=0 && hour<=11){
    console.log('Good morning!');
    
}
else if(hour>=12 && hour<=17){
    console.log('Good afternoon!')
}
else if(hour>=18 && hour<=23){
    console.log('Good evening!')
}
else{
    console.log('nooooo')
}

/**5 */

var score1=+prompt()
var score2=+prompt()
var score3=+prompt()

var avg = ((score1+score2+score3)/3).toFixed(2)


if(avg>=50){
    console.log( `Average: ${avg}, Status: Pass `)
}else{
    console.log(`Average: ${avg}, Status: Fail`)
}



/**6 */
var num1 = +prompt("enter num1")
var num2 = +prompt("enter num2")
var operator = prompt("enter operator")
switch (operator) {

    case "+":
        console.log(`${num1} ${operator} ${num2} = ${num1 + num2}`);
        break
    case "-":
        console.log(`${num1} ${operator} ${num2} = ${num1 - num2}`);
        break
    case "*":
        console.log(`${num1} ${operator} ${num2} = ${num1 * num2}`);
        break
    case "/":
        console.log(`${num1} ${operator} ${num2} = ${num1 / num2}`);
        break

}

/**7 */
var x = Number(window.prompt("Enter a number"));
var result = "";

for (var i = 1; i <= 10; i++) {
    result += x + " x " + i + " = " + (x * i) + "\n";

}

console.log(result);

/**8 */


var x=10
for(var i=1; i<=10; i++){
    if(i%2==0){
        console.log(i);
        

    }

}

/**9 */

var y=1

for(var i =1; i<=5;i++){

    
    y=y*i
}
 console.log(y)

/**10 */
var n = 1;

while (n * n <= 50) {
    n++;
}

console.log(+ n);

/**11 */
var num1 = Number(window.prompt("Enter first number"));
var num2 = Number(window.prompt("Enter second number"));

num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;
console.log("After Swapping: num1=" + num1 + ", num2=" + num2);


/**12 */

var x = Number(window.prompt("Enter your age"));
var y = window.prompt("Have ticket?");

if (x >= 18 || y == "yes") {
    console.log("Access granted: true");
}
else {
    console.log("Access granted: false");
}


/**13 */

var a =+prompt()
var b =+prompt()
var c =+prompt()
 
if(a>=b && a>=c){
    console.log(`Largest number is: ${a}`)
}    

else if(b>=a && b>=c){
      console.log(`Largest number is: ${b}`)

}
else if(c>=a && c>=b){
      console.log(`Largest number is: ${c}`)
}

/**14 */

var hours = +prompt("Enter hours worked:");
var rate = +prompt("Enter hourly rate:");

var regularPay;
var overtimePay;

if (hours > 40) {
    regularPay = 40 * rate;
    overtimePay = (hours - 40) * rate * 1.5;
} else {
    regularPay = hours * rate;
    overtimePay = 0;
}

var salary = regularPay + overtimePay;

console.log(`Regular: $${regularPay}, `);
console.log(`Overtime: $${overtimePay}, `);
console.log(`Total: $${salary}`);


/**15 */


var kg =+prompt()
var m =+prompt()
var bml = (kg/(m*m))
var x;

if(bml<18){

    x="Underweight"
}
else if(bml<24.5){
    x=" Normal weight"
}
else if(bml<30){
    x="Overweight"
}
else{
    x="Obese";
}



console.log("BMI: " + bml.toFixed(2));
console.log(" - " + x );

/**16 */






/**17 */

var operator =prompt()
if(operator !=1){
    var amount = +prompt()
}
var currentBalance = +prompt()
if(operator ==2){
    var balance = currentBalance - amount
    console.log(`Withdrew $${amount}. New balance: $${balance}`)
}
else if(operator ==3){
    var balance = currentBalance + amount
    console.log(`Deposited $${amount}. New balance: $${balance}`)

}
else if(operator ==1){
    console.log(`Your balance is: $${currentBalance}`)
}


/**18 */
var result =""
for(var i=1; i<=100;i++){
    if(i%3===0 && i%5===0){
        result+="FizzBuzz";
    }
    else if(i%3===0){
        result+="fizz";
    }
    else if(i%5===0){
        result+="Buzz";
    }

    else{
        result+= i + "";
    }
        
}
console.log(result.trim());

/**19 */
var rows = Number(prompt("enter row"));
var pattern+="";
for(var i =1 ; i<=rows; i++){
    var line ="";
    for( var j=1; j<=i; j++){
        line+="*"

    }
    pattern+=line+"\n"
}
console.log(pattern.trim());

/**20 */
var rows = Number(prompt("enter number"))
var pattern ="";

for(vari =1; i<=rows; i++){
    var line ="";
    for (var s=1; s<=rows;s++){
        line+="";
    }
}
