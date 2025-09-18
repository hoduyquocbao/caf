// Chú thích: File này định nghĩa lớp 'Messenger'.
// 'Messenger' triển khai mẫu thiết kế Publish/Subscribe (Pub/Sub).

// Nhập các thành phần cần thiết.
import { Servicable } from '../services'; // Nhập protocol đã được đổi tên.
import { Event } from './event';

type Handler = (event: Event) => void;

/**
 * @name Messenger
 * @class
 * @implements {Servicable}
 * @description Lớp triển khai mẫu Pub/Sub, hoạt động như một trung tâm điều phối sự kiện.
 */
export class Messenger implements Servicable {
    private readonly _handlers: Map<string, Handler[]> = new Map();

    /**
     * @name publish
     * @method
     * @description Phát đi một 'event' tới tất cả các handler đã đăng ký.
     * @param {Event} event - Đối tượng sự kiện cần phát đi.
     */
    public publish(event: Event): void {
        const handlers = this._handlers.get(event.name);
        if (handlers) {
            handlers.forEach(handler => handler(event));
        }
    }

    /**
     * @name subscribe
     * @method
     * @description Đăng ký một handler để lắng nghe một sự kiện.
     * @param {string} name - Tên của sự kiện cần lắng nghe.
     * @param {Handler} handler - Hàm sẽ được gọi khi sự kiện xảy ra.
     */
    public subscribe(name: string, handler: Handler): void {
        if (!this._handlers.has(name)) {
            this._handlers.set(name, []);
        }
        this._handlers.get(name)!.push(handler);
    }
}
