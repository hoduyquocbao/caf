// Chú thích: File này định nghĩa lớp 'Positionable'.
// 'Positionable' là một component (trait) cơ bản, nó cung cấp cho một entity
// một vị trí trong không gian làm việc 2D. Đây là một trong những component
// nền tảng nhất cho bất kỳ đối tượng nào cần được hiển thị trên canvas.

// Nhập các thành phần cần thiết.
import { Anyable } from '../core/anyable';   // Nhập 'Anyable' để đánh dấu đây là một component hợp lệ.
import { Vector } from '../utilities/vector'; // Nhập lớp 'Vector' để biểu diễn vị trí.

/**
 * @name Positionable
 * @class
 * @implements {Anyable}
 * @description Một component chứa dữ liệu về vị trí của một entity trong không gian làm việc.
 */
export class Positionable implements Anyable {
    // Chú thích: Thuộc tính lưu trữ tọa độ (x, y) của entity dưới dạng một đối tượng 'Vector'.
    // Việc sử dụng Vector giúp cho các phép toán liên quan đến vị trí trở nên gọn gàng và có cấu trúc.
    public position: Vector;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Positionable.
     * @param {Vector} [position] - Vị trí ban đầu của entity. Nếu không được cung cấp, mặc định sẽ là vector (0, 0).
     */
    constructor(position?: Vector) {
        // Gán giá trị cho vị trí. Nếu không có vị trí nào được cung cấp, tạo một Vector mới ở gốc tọa độ.
        this.position = position ?? new Vector(0, 0);
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Positionable.
