// Chú thích: File này định nghĩa lớp 'Messenger'.
// 'Messenger' triển khai mẫu thiết kế Publish/Subscribe (Pub/Sub), đóng vai trò
// là trung tâm điều phối sự kiện của ứng dụng. Nó cho phép các module giao tiếp
// với nhau một cách bất đồng bộ và lỏng lẻo (loosely coupled), giảm sự phụ thuộc
// trực tiếp và làm cho hệ thống dễ dàng mở rộng và bảo trì hơn.

// Nhập các thành phần cần thiết.
import { Service } from '../services/service'; // Nhập 'Service' để đánh dấu đây là một dịch vụ.
import { Event } from './event';             // Nhập lớp 'Event' cơ sở.

// Chú thích: Định nghĩa một bí danh kiểu (TypeAlias) cho một hàm xử lý sự kiện.
// Điều này giúp mã nguồn trở nên rõ ràng và dễ đọc hơn.
type Handler = (event: Event) => void;

/**
 * @name Messenger
 * @class
 * @implements {Service}
 * @description Lớp triển khai mẫu thiết kế Pub/Sub, hoạt động như một trung tâm điều phối sự kiện.
 */
export class Messenger implements Service {
    // Chú thích: Một thuộc tính private và chỉ đọc, là một cấu trúc Map.
    // Nó ánh xạ từ tên sự kiện (chuỗi) tới một mảng các hàm xử lý (handler) đã đăng ký cho sự kiện đó.
    private readonly _handlers: Map<string, Handler[]> = new Map();

    /**
     * @name publish
     * @method
     * @description Phát đi một 'event' tới tất cả các hàm xử lý đã đăng ký lắng nghe sự kiện đó.
     * @param {Event} event - Đối tượng sự kiện cần phát đi.
     */
    public publish(event: Event): void {
        // Lấy danh sách các handler đã đăng ký cho tên sự kiện này.
        const handlers = this._handlers.get(event.name);
        // Nếu có handler nào đã đăng ký,
        if (handlers) {
            // thì lặp qua và gọi từng handler, truyền vào đối tượng event.
            handlers.forEach(handler => handler(event));
        }
    } // Kết thúc phương thức publish.

    /**
     * @name subscribe
     * @method
     * @description Đăng ký một hàm xử lý ('handler') để được gọi khi một sự kiện có tên ('name') được phát đi.
     * @param {string} name - Tên của sự kiện cần lắng nghe.
     * @param {Handler} handler - Hàm sẽ được gọi khi sự kiện xảy ra.
     */
    public subscribe(name: string, handler: Handler): void {
        // Nếu chưa có handler nào được đăng ký cho sự kiện này,
        if (!this._handlers.has(name)) {
            // thì tạo một mảng rỗng cho nó.
            this._handlers.set(name, []);
        }
        // Lấy mảng các handler và đẩy handler mới vào.
        this._handlers.get(name)!.push(handler);
    } // Kết thúc phương thức subscribe.
} // Kết thúc lớp Messenger.
