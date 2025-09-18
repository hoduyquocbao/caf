// Chú thích: File này định nghĩa lớp 'Selectable'.
// 'Selectable' là một component (trait) đánh dấu rằng một entity có thể
// tương tác với hệ thống lựa chọn của người dùng (ví dụ: click chuột để chọn,
// hoặc kéo một vùng hình chữ nhật để chọn nhiều đối tượng).
// Nó chứa một cờ boolean đơn giản để theo dõi trạng thái lựa chọn.

// Nhập 'Anyable' để đánh dấu đây là một component hợp lệ.
import { Anyable } from '../core/anyable';

/**
 * @name Selectable
 * @class
 * @implements {Anyable}
 * @description Một component đánh dấu entity này có thể được người dùng lựa chọn.
 */
export class Selectable implements Anyable {
    // Chú thích: Một cờ boolean.
    // Nếu là 'true', entity hiện đang được chọn.
    // Nếu là 'false', entity không được chọn.
    // Trạng thái này thường được quản lý bởi 'selection system' hoặc 'interaction mode'.
    public flag: boolean;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Selectable.
     * @param {boolean} [flag=false] - Trạng thái lựa chọn ban đầu, mặc định là 'false' (không được chọn).
     */
    constructor(flag: boolean = false) {
        // Gán giá trị cho cờ lựa chọn.
        this.flag = flag;
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Selectable.
