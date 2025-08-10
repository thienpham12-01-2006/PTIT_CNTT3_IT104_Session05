var Book = /** @class */ (function () {
    function Book(title, author) {
        this.title = title;
        this.author = author;
    }
    Book.prototype.getInfo = function () {
        return "Ti\u00EAu \u0111\u1EC1: ".concat(this.title, ", T\u00E1c gi\u1EA3: ").concat(this.author);
    };
    return Book;
}());
var Library = /** @class */ (function () {
    function Library() {
        this.books = [];
    }
    Library.prototype.addBook = function (book) {
        this.books.push(book);
    };
    Library.prototype.showBooks = function () {
        console.log("Danh sách các quyển sách trong thư viện:");
        this.books.forEach(function (e, idx) {
            console.log("".concat(idx + 1, ". ").concat(e.getInfo()));
        });
    };
    return Library;
}());
// Khởi tạo 5 đối tượng Book
var boook1 = new Book("Mèn mén", "Tô Hoài");
var boook2 = new Book("Sách sách", "J.K. Rowling");
var boook3 = new Book("Đắc Nhân Tâm", "Dale Carnegie");
var boook4 = new Book("Tuổi Trẻ Đáng Giá Bao Nhiêu", "Rosie Nguyễn");
var boook5 = new Book("Nhà Giả Kim", "Paulo Coelho");
// Khởi tạo thư viện
var library = new Library();
// Thêm sách vào thư viện
library.addBook(boook1);
library.addBook(boook2);
library.addBook(boook3);
library.addBook(boook4);
library.addBook(boook5);
// Xem danh sách các quyển sách trong thư viện
library.showBooks();
