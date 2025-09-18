// Chú thích: File này định nghĩa lớp 'Vector', một lớp dữ liệu bất biến (immutable)
// để biểu diễn một vector 2D trong không gian Euclide.
// Vector được sử dụng rộng rãi trong các ứng dụng đồ họa để biểu diễn các khái niệm
// như vị trí, vận tốc, hướng, và độ dịch chuyển.
// Việc thiết kế nó là bất biến giúp ngăn ngừa các lỗi do thay đổi trạng thái không mong muốn,
// làm cho các phép toán trở nên an toàn và dễ dự đoán hơn.

/**
 * @name Vector
 * @class
 * @description Biểu diễn một vector 2D bất biến với các thành phần x và y.
 */
export class Vector {
    // Chú thích: Một thuộc tính chỉ đọc (readonly) để lưu trữ thành phần hoành độ (abscissa) của vector.
    // Việc khai báo là 'readonly' đảm bảo giá trị này không thể bị thay đổi sau khi đối tượng được khởi tạo.
    public readonly x: number;

    // Chú thích: Một thuộc tính chỉ đọc (readonly) để lưu trữ thành phần tung độ (ordinate) của vector.
    // Việc khai báo là 'readonly' đảm bảo giá trị này không thể bị thay đổi sau khi đối tượng được khởi tạo.
    public readonly y: number;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Vector.
     * @param {number} [x=0] - Giá trị cho thành phần x, mặc định là 0.
     * @param {number} [y=0] - Giá trị cho thành phần y, mặc định là 0.
     */
    constructor(x: number = 0, y: number = 0) {
        // Gán giá trị đầu vào cho thuộc tính x.
        this.x = x;
        // Gán giá trị đầu vào cho thuộc tính y.
        this.y = y;
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Vector.
