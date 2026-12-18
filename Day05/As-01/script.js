const students = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true,
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false,
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true,
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
      
    }
];

students.forEach((students) => {
    console.log(students);
});

const studentDetails = students.map((student) => {
return{
    name : student.name,
    email : student.email,
    course : student.course,


};

});
console.log(studentDetails);


const mernStudents = students.filter((student) => {
return student.course == "MERN stack";



});
console.log(mernStudents);

const highStudents = students.filter((student) => {

})



const result = students.filter((student) => {
    return student.marks > 75;
});

result.forEach((student) => {
    console.log(`${student.name} - ${student.marks}`);
});

const resultId = students.find((student) => {
    return student.id==3
});

const sortedStudents = students.sort((a, b) => {
    return b.marks - a.marks;
});

console.table(sortedStudents);

const upperNames = students.map((student) => {
    return student.name.toUpperCase();
});

console.log(upperNames);