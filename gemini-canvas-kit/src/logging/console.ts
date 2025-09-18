// Chú thích: File này định nghĩa lớp 'Console', một lớp triển khai cụ thể của giao thức 'Logger'.
// Nhiệm vụ của lớp này là ghi các thông điệp log ra cửa sổ console của trình duyệt.
// Đây là trình ghi log mặc định và hữu ích nhất trong môi trường phát triển để theo dõi hoạt động của ứng dụng.
// Lớp này cũng triển khai giao thức 'Service' để nó có thể được đăng ký và quản lý bởi 'Locator'.

// Nhập các thành phần cần thiết từ các module khác.
import { Level } from './level'; // Nhập Enum 'Level' để xác định cấp độ log.
import { Logger } from './logger'; // Nhập giao thức 'Logger' để đảm bảo lớp tuân thủ hợp đồng.
import { Service } from '../services/service'; // Nhập giao thức 'Service' để đánh dấu lớp này là một dịch vụ.

/**
 * @name Console
 * @class
 * @implements {Logger, Service}
 * @description Một trình ghi log cụ thể, ghi các thông điệp ra console của hệ thống.
 */
export class Console implements Logger, Service {
    /**
     * @name log
     * @method
     * @description Triển khai phương thức ghi log, ánh xạ các 'Level' tới các phương thức console tương ứng.
     * @param {Level} level - Cấp độ nghiêm trọng của thông điệp.
     * @param {string} message - Nội dung chính của thông điệp.
     * @param {any[]} [args] - Các tham số hoặc đối tượng bổ sung tùy chọn để ghi kèm, hữu ích cho việc gỡ lỗi.
     */
    public log(level: Level, message: string, ...args: any[]): void {
        // Tạo một chuỗi định dạng cho phần đầu của thông điệp log, bao gồm cả timestamp và cấp độ.
        const output = `[${new Date().toISOString()}] [${level}] ${message}`;

        // Sử dụng một câu lệnh switch để gọi phương thức console phù hợp với cấp độ log.
        // Việc này giúp tận dụng các biểu tượng và bộ lọc màu sắc riêng của trình duyệt cho từng cấp độ.
        switch (level) {
            // Đối với DEBUG, sử dụng console.debug (hoặc console.log nếu không có).
            case Level.DEBUG:
                // Ghi log gỡ lỗi.
                console.debug(output, ...args);
                // Dừng lại.
                break;
            // Đối với INFO, sử dụng console.info.
            case Level.INFO:
                // Ghi log thông tin.
                console.info(output, ...args);
                // Dừng lại.
                break;
            // Đối với WARNING, sử dụng console.warn.
            case Level.WARNING:
                // Ghi log cảnh báo.
                console.warn(output, ...args);
                // Dừng lại.
                break;
            // Đối với ERROR và CRITICAL, sử dụng console.error.
            case Level.ERROR:
            case Level.CRITICAL:
                // Ghi log lỗi.
                console.error(output, ...args);
                // Dừng lại.
                break;
            // Mặc định, sử dụng console.log cho các trường hợp khác.
            default:
                // Ghi log thông thường.
                console.log(output, ...args);
                // Dừng lại.
                break;
        } // Kết thúc switch.
    } // Kết thúc phương thức log.
} // Kết thúc lớp Console.
