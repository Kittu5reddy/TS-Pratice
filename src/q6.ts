//  Grade Calculator Accept marks and return grades using conditional logic.
type Grade = "A" | "B" | "C" | "F"
type GenerateGrade = (marks: number) => Grade

const marksToGrade: GenerateGrade = (marks) => {
    if (marks > 90 && marks <= 100) {
        return "A"
    }
    else if (marks > 80 && marks <= 90) {
        return "B"
    }
    else if (marks > 70 && marks <= 80) {
        return "C"
    }
    else {
        return "F"
    }
}

console.log(marksToGrade(100));
console.log(marksToGrade(90));
console.log(marksToGrade(70));