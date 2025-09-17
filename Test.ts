type Student={
    firstName: String;
    lastName: String;
    age: Number;
    scores: number[];
};

const myStudent: Student = {
    firstName: 'John',
    lastName: 'Doe',
    age: 20,
    scores: [15, 20, 16],
};

const myStudent2: Student = {
    firstName: 'Jane',
    lastName: 'Smith',
    age: 22,
    scores: [18, 19, 17],
};

const myStudent3: Student = {
    firstName: 'Alice',
    lastName: 'Johnson',
    age: 21,
    scores: [20, 20, 19],
};

console.log(myStudent); // Output the student object to the console in JSON format

function calculateAverageScore(student: Student): number {
    return student.scores.reduce((a, b) => a + b, 0) / student.scores.length;
}

console.log(`Average Score: ${calculateAverageScore(myStudent)}`); // Output the average score to the console

// Create a function that takes and array of students and return the student who has the greatest grade
function getTopStudent(Students: Student[]): Student {
    const topStudent = Students.reduce((prev, current) => {
        for (let i = 0; i < prev.scores.length; i++) {
            if (prev.scores[i] > current.scores[i]) {
                return prev;
            } else if (prev.scores[i] < current.scores[i]) {
                return current;
            }
        }
        return prev;
    });
    return topStudent;
}
console.log(getTopStudent([myStudent, myStudent2, myStudent3]));

// Create a function that takes and array of students and return the student who has the greatest grade SOLUTION 2
function findHighestScore(students: Student): number {
    return Math.max(...students.scores);
}

function findStudentWithHighestScore(students: Student[]): Student | undefined {
    return students.reduce((maxStudent, student) => {
        if (
            !maxStudent || findHighestScore(student) > findHighestScore(maxStudent)
        ) {
            return student;
        }
        return maxStudent;
    }, students[0]);
}

//Create a new type grade that containes the grades and a coefficient for the grades then update the student type instead of an array of scores they will have the scores and then adjust the average function to take the coeffiveint into account
type Grade = {
    score: number;
    coefficient: number;
}
type Student2 = {
    firstName: "Smith";
    lastName: "Naismith";
    age:"17";
}


