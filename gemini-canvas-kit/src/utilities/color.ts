// Chú thích: File này định nghĩa lớp 'Color', một lớp dữ liệu bất biến (immutable)
// để biểu diễn và thao tác với các giá trị màu sắc theo mô hình RGBA (Red, Green, Blue, Alpha).
// Lớp này cũng bao gồm một phương thức để chuyển đổi màu sắc thành một chuỗi CSS hợp lệ.

/**
 * @name Color
 * @class
 * @description Biểu diễn một màu RGBA bất biến.
 */
export class Color {
    // Chú thích: Thuộc tính chỉ đọc, lưu trữ kênh màu đỏ (Red) dưới dạng một số nguyên trong khoảng [0, 255].
    public readonly r: number;

    // Chú thích: Thuộc tính chỉ đọc, lưu trữ kênh màu xanh lá (Green) dưới dạng một số nguyên trong khoảng [0, 255].
    public readonly g: number;

    // Chú thích: Thuộc tính chỉ đọc, lưu trữ kênh màu xanh dương (Blue) dưới dạng một số nguyên trong khoảng [0, 255].
    public readonly b: number;

    // Chú thích: Thuộc tính chỉ đọc, lưu trữ kênh alpha (độ trong suốt) dưới dạng một số thực trong khoảng [0.0, 1.0].
    public readonly a: number;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Color.
     * @param {number} [r=0] - Giá trị kênh đỏ (0-255).
     * @param {number} [g=0] - Giá trị kênh xanh lá (0-255).
     * @param {number} [b=0] - Giá trị kênh xanh dương (0-255).
     * @param {number} [a=1.0] - Giá trị kênh alpha (0.0-1.0).
     */
    constructor(r: number = 0, g: number = 0, b: number = 0, a: number = 1.0) {
        this.r = r;
        this.g = g;
        this.b = b;
        this.a = a;
    }

    /**
     * @name toString
     * @method
     * @description Chuyển đổi đối tượng Color thành một chuỗi màu CSS 'rgba()'.
     * @returns {string} - Chuỗi màu sắc hợp lệ cho CSS.
     */
    public toString(): string {
        // Trả về chuỗi được định dạng theo cú pháp `rgba(red, green, blue, alpha)`.
        return `rgba(${this.r}, ${this.g}, ${this.b}, ${this.a})`;
    } // Kết thúc phương thức toString.
} // Kết thúc lớp Color.
