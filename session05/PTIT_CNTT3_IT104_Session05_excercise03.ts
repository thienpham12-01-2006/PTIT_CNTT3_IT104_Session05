class Employee {
    public name: string;
    protected age: number; company: string;
    private phone: string;
    constructor(name: string, age: number, company: string, phone: string) {
        this.name = name;
        this.age = age;
        this.company = company;
        this.phone = phone;
    }
    getInfo(): string {
        return `Tên: ${this.name}, Tuổi: ${this.age}, Công ty: ${this.company}, Điện thoại: ${this.phone}`;
    }
}
let employee1 = new Employee("Pham Hoang Thien", 19, "Rikkei", "0834124459");
let employee2 = new Employee("Nguyen Van A", 20, "FPT", "0123456789");
console.log(employee1.getInfo());
console.log(employee2.getInfo());