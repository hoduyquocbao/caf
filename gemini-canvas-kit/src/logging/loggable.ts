// Chú thích: File này định nghĩa Giao thức (Protocol) 'Loggable'.
// 'Loggable' cung cấp một giao diện (interface) chuẩn cho tất cả các trình ghi log.
// Tên 'Loggable' tuân thủ quy tắc hậu tố '-able' cho các protocol.

// Nhập Enum 'Level' để sử dụng trong định nghĩa phương thức của giao thức.
import { Level } from './level';

/**
 * @name Loggable
 * @interface
 * @description Định nghĩa giao diện chuẩn cho một đối tượng có khả năng ghi log.
 */
export interface Loggable {
    /**
     * @name log
     * @method
     * @description Ghi một thông điệp log với một cấp độ nghiêm trọng cụ thể.
     * @param {Level} level - Cấp độ nghiêm trọng của thông điệp (DEBUG, INFO, etc.).
     * @param {string} message - Nội dung của thông điệp cần ghi.
     * @param {unknown[]} [args] - Các tham số bổ sung tùy chọn để ghi kèm.
     */
    log(level: Level, message: string, ...args: unknown[]): void;
}
