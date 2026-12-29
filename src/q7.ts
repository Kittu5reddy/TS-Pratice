// . Even/Odd Checker Implement a function that identifies even and odd numbers.


type returnType = "EVEN" | "ODD"
type EvenOrOdd = (num: number) => returnType


const fun: EvenOrOdd = (num: number) => num % 2 == 0 ? "EVEN" : "ODD"
console.log(fun(11));
console.log(fun(10));
