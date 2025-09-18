// Chú thích: File này định nghĩa Giao thức (Protocol) 'Switchable'.
// 'Switchable' đại diện cho một trạng thái tương tác của người dùng (trước đây gọi là 'Mode').
// Tên 'Switchable' được chọn để tuân thủ quy tắc hậu tố '-able' và mô tả khả năng
// được 'switch' (chuyển đổi) bởi Interaction Manager.

// Nhập các thành phần cần thiết từ các module khác.
import { Context } from '../core/context';
import { Event } from '../events/event';

/**
 * @name Switchable
 * @interface
 * @description Một giao thức định nghĩa giao diện chung cho một chế độ tương tác có thể chuyển đổi.
 */
export interface Switchable {
    /**
     * @name enter
     * @method
     * @description Được gọi một lần khi máy trạng thái chuyển sang chế độ này.
     * @param {Context} context - Context của ứng dụng.
     */
    enter(context: Context): void;

    /**
     * @name exit
     * @method
     * @description Được gọi một lần khi máy trạng thái thoát khỏi chế độ này.
     * @param {Context} context - Context của ứng dụng.
     */
    exit(context: Context): void;

    /**
     * @name pointerdown
     * @method
     * @description Xử lý sự kiện khi người dùng nhấn chuột hoặc chạm vào màn hình.
     * @param {Context} context - Context của ứng dụng.
     * @param {Event} event - Đối tượng sự kiện chứa thông tin chi tiết.
     */
    pointerdown(context: Context, event: Event): void;

    /**
     * @name pointermove
     * @method
     * @description Xử lý sự kiện khi người dùng di chuyển con trỏ chuột hoặc ngón tay.
     * @param {Context} context - Context của ứng dụng.
     * @param {Event} event - Đối tượng sự kiện chứa thông tin chi tiết.
     */
    pointermove(context: Context, event: Event): void;

    /**
     * @name pointerup
     * @method
     * @description Xử lý sự kiện khi người dùng nhả chuột hoặc kết thúc chạm.
     * @param {Context} context - Context của ứng dụng.
     * @param {Event} event - Đối tượng sự kiện chứa thông tin chi tiết.
     */
    pointerup(context: Context, event: Event): void;

    /**
     * @name keydown
     * @method
     * @description Xử lý sự kiện khi người dùng nhấn một phím trên bàn phím.
     * @param {Context} context - Context của ứng dụng.
     * @param {Event} event - Đối tượng sự kiện chứa thông tin chi tiết.
     */
    keydown(context: Context, event: Event): void;
}
