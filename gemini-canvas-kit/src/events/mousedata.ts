// Chú thích: File này định nghĩa lớp 'MouseData'.
// 'MouseData' là một lớp dữ liệu (data class) đơn giản để đóng gói các thông tin
// chi tiết của một sự kiện chuột. Thay vì truyền nhiều tham số riêng lẻ, việc
// nhóm chúng vào một đối tượng giúp cho việc truyền dữ liệu sự kiện trở nên
// gọn gàng, có cấu trúc và dễ mở rộng hơn trong tương lai.

// Nhập lớp 'Vector' để biểu diễn vị trí của con trỏ chuột.
import { Vector } from '../utilities/vector';

/**
 * @name MouseData
 * @class
 * @description Đóng gói các thông tin chi tiết của một sự kiện chuột.
 */
export class MouseData {
    // Chú thích: Thuộc tính chỉ đọc, lưu trữ vị trí của con trỏ chuột tại thời điểm xảy ra sự kiện.
    public readonly position: Vector;

    // Chú thích: Thuộc tính chỉ đọc, lưu trữ mã của nút chuột đã được nhấn (ví dụ: 0: trái, 1: giữa, 2: phải).
    public readonly button: number;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp MouseData.
     * @param {Vector} position - Vị trí của con trỏ chuột.
     * @param {number} button - Mã của nút chuột.
     */
    constructor(position: Vector, button: number) {
        // Gán giá trị cho vị trí.
        this.position = position;
        // Gán giá trị cho nút chuột.
        this.button = button;
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp MouseData.
