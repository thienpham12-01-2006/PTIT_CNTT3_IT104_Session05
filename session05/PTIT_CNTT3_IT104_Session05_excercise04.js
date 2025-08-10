var Vehicle = /** @class */ (function () {
    function Vehicle(id, name, year, company) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }
    Vehicle.prototype.getInfo = function () {
        return "ID: ".concat(this.id, ", Ten xe: ").concat(this.name, ", Nam san xuat: ").concat(this.year, ", Hang xe: ").concat(this.company);
    };
    return Vehicle;
}());
// Tạo thực thể và kiểm tra
var v1 = new Vehicle(1, "Accent", 2023, "Hyundai");
console.log(v1.getInfo());
