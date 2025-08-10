class student{
    public name: string;
    public age: number;
    public email: string;
    constructor(name: string, age: number, email: string) {
        this.name = name;
        this.age = age;
        this.email = email;
    }
    getInfo(): string {
        return `Tên: ${this.name}, Tuổi: ${this.age}, Email: ${this.email}`;
    }
}
const students: student[] = [
    new student("nhat thien", 20, "lmaolmao@gmail.com"),
    new student("Nguyen Van A", 22, "A@gmail.com"),
    new student("son tung", 21, "lmaolmao1@gmail.com"),
]
    for (const student of students) {
    console.log(student.getInfo());
    }