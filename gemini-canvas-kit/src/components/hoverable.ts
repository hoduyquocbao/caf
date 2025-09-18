// Chú thích: File này định nghĩa lớp 'Hoverable'.
// 'Hoverable' là một component (trait) đánh dấu rằng một entity đang
// có con trỏ chuột của người dùng di chuyển qua.
// Tương tự như 'Selectable', nó chứa một cờ boolean đơn giản được quản lý
// bởi các hệ thống tương tác (interaction systems) để theo dõi trạng thái này.
// Các hệ thống khác (như rendering system) có thể dựa vào component này để
// thay đổi giao diện của entity (ví dụ: làm nổi bật đường viền).

// Nhập 'Anyable' để đánh dấu đây là một component hợp lệ.
import { Anyable } from '../core/anyable';

/**
 * @name Hoverable
 * @class
 * @implements {Anyable}
 * @description Một component cho phép entity phản ứng với sự kiện di chuột qua.
 */
export class Hoverable implements Anyable {
    // Chú thích: Một cờ boolean.
    // Nếu là 'true', con trỏ chuột hiện đang nằm trên entity.
    // Nếu là 'false', con trỏ chuột không nằm trên entity.
    // Trạng thái này được cập nhật liên tục bởi 'input system'.
    public flag: boolean;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Hoverable.
     * @param {boolean} [flag=false] - Trạng thái hover ban đầu, mặc định là 'false'.
     */
    constructor(flag: boolean = false) {
        // Gán giá trị cho cờ hover.
        this.flag = flag;
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Hoverable.
