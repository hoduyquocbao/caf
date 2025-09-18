// Chú thích: File này định nghĩa lớp 'Mousedata'.
// 'Mousedata' là một lớp dữ liệu đơn giản để đóng gói các thông tin chi tiết
// của một sự kiện chuột. Tên 'Mousedata' là một từ đơn để tuân thủ quy tắc.

// Nhập lớp 'Vector' để biểu diễn vị trí của con trỏ chuột.
import { Vector } from '../utilities/vector';

/**
 * @name Mousedata
 * @class
 * @description Đóng gói thông tin chi tiết của một sự kiện chuột.
 */
export class Mousedata {
    // Vị trí của con trỏ chuột trên màn hình.
    public readonly position: Vector;
    // Nút chuột nào đã được nhấn.
    public readonly button: number;

    constructor(position: Vector, button: number) {
        this.position = position;
        this.button = button;
    }
}
