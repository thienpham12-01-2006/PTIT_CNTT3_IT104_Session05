var student = /** @class */ (function () {
    function student(name, age, email) {
        this.name = name;
        this.age = age;
        this.email = email;
    }
    student.prototype.getInfo = function () {
        return "T\u00EAn: ".concat(this.name, ", Tu\u1ED5i: ").concat(this.age, ", Email: ").concat(this.email);
    };
    return student;
}());
var students = [
    new student("nhat thien", 20, "lmaolmao@gmail.com"),
    new student("Nguyen Van A", 22, "A@gmail.com"),
    new student("son tung", 21, "lmaolmao1@gmail.com"),
];
for (var _i = 0, students_1 = students; _i < students_1.length; _i++) {
    var student_1 = students_1[_i];
    console.log(student_1.getInfo());
}
