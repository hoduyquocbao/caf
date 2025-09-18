// Chú thích: File này định nghĩa lớp 'Linkable'.
// 'Linkable' là một component (trait) đặc biệt, chỉ dành cho các entity đóng vai trò
// là một kết nối (một cạnh - edge) trong đồ thị. Nó lưu trữ các tham chiếu
// đến entity nguồn (source) và entity đích (target) của kết nối đó.

// Nhập các thành phần cần thiết.
import { Anyable } from '../core/anyable'; // Nhập 'Anyable' để đánh dấu đây là một component hợp lệ.
import { Entity } from '../core/entity';   // Nhập 'Entity' để sử dụng làm kiểu cho source và target.

/**
 * @name Linkable
 * @class
 * @implements {Anyable}
 * @description Một component đặc biệt dành cho các entity đóng vai trò là kết nối (cạnh).
 */
export class Linkable implements Anyable {
    // Chú thích: Thuộc tính lưu trữ 'Entity' ID của node bắt đầu kết nối (node nguồn).
    public source: Entity;

    // Chú thích: Thuộc tính lưu trữ 'Entity' ID của node kết thúc kết nối (node đích).
    public target: Entity;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Linkable.
     * @param {Entity} source - ID của entity nguồn.
     * @param {Entity} target - ID của entity đích.
     */
    constructor(source: Entity, target: Entity) {
        // Gán giá trị cho entity nguồn.
        this.source = source;
        // Gán giá trị cho entity đích.
        this.target = target;
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Linkable.
