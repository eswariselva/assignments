/*
* This program demonstrates the use of 3D Array to represent the following data:
* Semesters as the first dimension.
* Subjects and Marks as the second dimension.
* Actual values for Subject Names and Marks as the third dimension.
*/

//Tuple Array
let studentData: [string,number][][] =[
    //Semester1 :Subjects and Marks
    [
        ["Mathematics",78],
        ["Physics",85],
        ["Chemistry",91],
        ["Computer Programming",74],
        ["Engineering Drawing",88],
        ["Basic Electrical Engineering",79]
    ],
    //Semester2 :Subjects and Marks
    [
        ["Mathematics II",82],
        ["Mechanics",77],
        ["Environmental science",93],
        ["Basic Electronics",69],
        ["Engineering Physics",84],
        ["Engineering graphics",90]
    ],
    //Semester3 :Subjects and Marks
    [
        ["Data Structures",88],
        ["Discrete Mathematics",81],
        ["Digital Electronics",76],
        ["Operating Systems",92],
        ["Signals and Systems",85],
        ["Object-Oriented Programming",78]
    ],
    //Semester4 :Subjects and Marks
    [
        ["Algorithms",91],
        ["Computer Networks",73],
        ["Database Systems",89],
        ["Microprocessors",80],
        ["Communication Engineering",76],
        ["Software Engineering",87]
    ],
    //Semester5 :Subjects and Marks
    [
        ["Probability & Statistics",86],
        ["Machine Learning",88],
        ["Compiler Design",84],
        ["Theory of Computation",95],
        ["Embedded Systems",73],
        ["Computer Graphics",90]
    ]
];

// Print Semester 3 - Subject 4 and Subject 5 Names.
console.log(studentData[2][3][0]);
console.log(studentData[2][4][0]);

// Print Semester 5 - Subject 3 and Subject 6 marks 
console.log(studentData[4][2][1]);
console.log(studentData[4][5][1]);