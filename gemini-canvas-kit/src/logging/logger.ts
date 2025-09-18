// Chú thích: File này định nghĩa Giao thức (Protocol) 'Logger'.
// 'Logger' cung cấp một giao diện (interface) chuẩn cho tất cả các trình ghi log.
// Việc định nghĩa một giao thức chung cho phép hệ thống có thể dễ dàng hoán đổi
// các cơ chế ghi log khác nhau (ví dụ: ghi ra console, file, hoặc một dịch vụ mạng)
// mà không cần thay đổi mã nguồn ở những nơi gọi đến logger (tuân thủ Dependency Inversion Principle).

// Nhập Enum 'Level' để sử dụng trong định nghĩa phương thức của giao thức.
import { Level } from './level';

/**
 * @name Logger
 * @interface
 * @description Định nghĩa giao diện chuẩn cho một trình ghi log, bao gồm một phương thức 'log' duy nhất.
 */
export interface Logger {
    /**
     * @name log
     * @method
     * @description Ghi một thông điệp log với một cấp độ nghiêm trọng cụ thể.
     * @param {Level} level - Cấp độ nghiêm trọng của thông điệp (DEBUG, INFO, etc.).
     * @param {string} message - Nội dung của thông điệp cần ghi.
     * @param {unknown[]} [args] - Các tham số bổ sung tùy chọn để ghi kèm, sử dụng 'unknown' để an toàn kiểu.
     */
    log(level: Level, message: string, ...args: unknown[]): void;
}
