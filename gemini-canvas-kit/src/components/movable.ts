// Chú thích: File này định nghĩa lớp 'Movable'.
// 'Movable' là một component (trait) đánh dấu rằng một entity có thể được di chuyển
// bởi người dùng hoặc bởi một hệ thống khác. Nó không chứa dữ liệu vị trí
// (dữ liệu đó nằm trong 'Positionable'), mà chỉ hoạt động như một cờ cho phép
// hoặc vô hiệu hóa hành vi di chuyển.

// Nhập 'Anyable' để đánh dấu đây là một component hợp lệ.
import { Anyable } from '../core/anyable';

/**
 * @name Movable
 * @class
 * @implements {Anyable}
 * @description Một component đánh dấu entity này có thể thay đổi vị trí.
 */
export class Movable implements Anyable {
    // Chú thích: Một cờ boolean.
    // Nếu là 'true', vị trí của entity có thể được thay đổi.
    // Nếu là 'false', vị trí của entity bị khóa (không thể di chuyển).
    public flag: boolean;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Movable.
     * @param {boolean} [flag=true] - Trạng thái cho phép di chuyển ban đầu, mặc định là 'true' (được phép di chuyển).
     */
    constructor(flag: boolean = true) {
        // Gán giá trị cho cờ di chuyển.
        this.flag = flag;
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Movable.
