// Chú thích: File này định nghĩa Giao thức (Protocol) 'Mode'.
// 'Mode' đại diện cho một trạng thái tương tác của người dùng (ví dụ: chế độ 'chọn',
// chế độ 'di chuyển', chế độ 'tạo kết nối'). Bằng cách sử dụng một máy trạng thái
// với các 'Mode' khác nhau, hệ thống có thể xử lý các đầu vào của người dùng
// một cách có tổ chức và theo ngữ cảnh, tránh các logic if/else phức tạp.

// Nhập các thành phần cần thiết từ các module khác.
import { Context } from '../core/context'; // Nhập 'Context' để các phương thức của mode có thể truy cập trạng thái ứng dụng.
import { Event } from '../events/event';   // Nhập lớp 'Event' thực sự từ module 'events'.

/**
 * @name Mode
 * @interface
 * @description Một giao thức định nghĩa giao diện chung cho một chế độ tương tác,
 * bao gồm các phương thức vòng đời ('enter', 'exit') và các phương thức xử lý sự kiện.
 */
export interface Mode {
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
