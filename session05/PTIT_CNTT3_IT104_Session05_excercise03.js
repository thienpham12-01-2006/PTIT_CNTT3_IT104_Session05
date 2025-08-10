var Employee = /** @class */ (function () {
    function Employee(name, age, company, phone) {
        this.name = name;
        this.age = age;
        this.company = company;
        this.phone = phone;
    }
    Employee.prototype.getInfo = function () {
        return "T\u00EAn: ".concat(this.name, ", Tu\u1ED5i: ").concat(this.age, ", C\u00F4ng ty: ").concat(this.company, ", \u0110i\u1EC7n tho\u1EA1i: ").concat(this.phone);
    };
    return Employee;
}());
var employee1 = new Employee("Pham Hoang Thien", 19, "Rikkei", "0834124459");
var employee2 = new Employee("Nguyen Van A", 20, "FPT", "0123456789");
console.log(employee1.getInfo());
console.log(employee2.getInfo());
