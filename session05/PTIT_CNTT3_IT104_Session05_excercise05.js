var Rectangle = /** @class */ (function () {
    function Rectangle(width, height) {
        this._width = width;
        this._height = height;
    }
    Object.defineProperty(Rectangle.prototype, "width", {
        get: function () {
            return this._width;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rectangle.prototype, "height", {
        get: function () {
            return this._height;
        },
        enumerable: false,
        configurable: true
    });
    Rectangle.prototype.getArea = function () {
        return this._width * this._height;
    };
    Rectangle.prototype.getPerimeter = function () {
        return 2 * (this._width + this._height);
    };
    Rectangle.prototype.setSize = function (width, height) {
        this._width = width;
        this._height = height;
    };
    return Rectangle;
}());
var retangle = new Rectangle(5, 3);
console.log("Chiều dài:", retangle.width);
console.log("Chiều rộng:", retangle.height);
console.log("Chu vi:", retangle.getPerimeter());
console.log("Diện tích:", retangle.getArea());
retangle.setSize(10, 7);
console.log("Sau khi cập nhật kích thước:");
console.log("Chiều dài:", retangle.width);
console.log("Chiều rộng:", retangle.height);
console.log("Chu vi:", retangle.getPerimeter());
console.log("Diện tích:", retangle.getArea());
