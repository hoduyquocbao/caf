// Chú thích: File này định nghĩa lớp 'Visibleable'.
// 'Visibleable' là một component (trait) được quản lý bởi hệ thống culling
// (culling system - một hệ thống tối ưu hóa hiệu năng).
// Nó đánh dấu rằng một entity hiện đang nằm trong tầm nhìn của viewport
// (khung nhìn của người dùng) và do đó cần được xử lý bởi hệ thống rendering.
// Các entity nằm ngoài viewport sẽ có cờ này là 'false' để bỏ qua việc vẽ,
// giúp tiết kiệm tài nguyên xử lý một cách đáng kể.

// Nhập 'Anyable' để đánh dấu đây là một component hợp lệ.
import { Anyable } from '../core/anyable';

/**
 * @name Visibleable
 * @class
 * @implements {Anyable}
 * @description Một component được quản lý bởi 'culling system', đánh dấu rằng entity hiện đang nằm trong tầm nhìn của viewport.
 */
export class Visibleable implements Anyable {
    // Chú thích: Một cờ boolean.
    // Nếu là 'true', ít nhất một phần của entity nằm trong viewport và cần được vẽ.
    // Nếu là 'false', entity hoàn toàn nằm ngoài viewport và có thể được bỏ qua bởi rendering system.
    public flag: boolean;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Visibleable.
     * @param {boolean} [flag=true] - Trạng thái hiển thị ban đầu, mặc định là 'true' (giả định entity được tạo ra trong tầm nhìn).
     */
    constructor(flag: boolean = true) {
        // Gán giá trị cho cờ hiển thị.
        this.flag = flag;
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Visibleable.
