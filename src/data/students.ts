export type Student = {
  id: number;
  name: string;
  grade: string;
  course: string;
  gender: "male" | "female";
};

export const studentsData: Student[] = [
  {
    id: 1,
    name: "Student 1",
    grade: "A",
    course: "Computer Science",
    gender: "male",
  },
  {
    id: 2,
    name: "Student 2",
    grade: "B+",
    course: "Business Administration",
    gender: "female",
  },
  {
    id: 3,
    name: "Student 3",
    grade: "C-",
    course: "Mechanical Engineering",
    gender: "male",
  },
];