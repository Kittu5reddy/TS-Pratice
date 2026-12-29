// 1. Student Profile Create a student object with name, age, CGPA and college. Apply correct primitive types.
type StudentType = {
    name: string,
    age: number,
    CGPA: number,
    college: string
}

interface StudentInterface {
    name: string
    age: number
    CGPA: number
    college: string
}

let student1: StudentType = {
    name: "kaushik",
    age: 23,
    CGPA: 8.5,
    college: "AU"
}
let student2: StudentInterface = {
    name: "susmitha",
    age: 24,
    CGPA: 9.0,
    college: "AU"
}