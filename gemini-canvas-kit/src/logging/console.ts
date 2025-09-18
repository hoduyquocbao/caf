// Chú thích: File này định nghĩa lớp 'Console', một lớp triển khai cụ thể của giao thức 'Loggable'.
// Nhiệm vụ của lớp này là ghi các thông điệp log ra cửa sổ console của trình duyệt.

// Nhập các thành phần cần thiết từ các module khác.
import { Level } from './level';
import { Loggable } from './loggable';
import { Servicable } from '../services'; // Nhập protocol đã được đổi tên

/**
 * @name Console
 * @class
 * @implements {Loggable, Servicable}
 * @description Một trình ghi log cụ thể, ghi các thông điệp ra console của hệ thống.
 */
export class Console implements Loggable, Servicable {
    /**
     * @name log
     * @method
     * @description Triển khai phương thức ghi log.
     * @param {Level} level - Cấp độ nghiêm trọng của thông điệp.
     * @param {string} message - Nội dung chính của thông điệp.
     * @param {unknown[]} [args] - Các tham số hoặc đối tượng bổ sung tùy chọn để ghi kèm.
     */
    public log(level: Level, message: string, ...args: unknown[]): void {
        const output = `[${new Date().toISOString()}] [${level}] ${message}`;

        switch (level) {
            case Level.DEBUG:
                console.debug(output, ...args);
                break;
            case Level.INFO:
                console.info(output, ...args);
                break;
            case Level.WARNING:
                console.warn(output, ...args);
                break;
            case Level.ERROR:
            case Level.CRITICAL:
                console.error(output, ...args);
                break;
            default:
                console.log(output, ...args);
                break;
        }
    }
}
