// Chú thích: File này định nghĩa lớp 'Manager' cho module 'interaction'.
// Lớp này quản lý một máy trạng thái cho các tương tác của người dùng.

// Nhập các thành phần cần thiết.
import { Context } from '../core/context';
import { Servicable } from '../services'; // Nhập protocol đã được đổi tên
import { Switchable } from './switchable';

/**
 * @name Manager
 * @class
 * @implements {Servicable}
 * @description Lớp quản lý việc chuyển đổi giữa các 'Switchable' tương tác khác nhau.
 */
export class Manager implements Servicable {
    private readonly _modes: Map<string, Switchable> = new Map();
    private _current: Switchable | undefined;

    /**
     * @name register
     * @method
     * @description Đăng ký một chế độ tương tác mới với manager.
     * @param {string} name - Tên định danh cho chế độ.
     * @param {Switchable} mode - Thể hiện của chế độ cần đăng ký.
     */
    public register(name: string, mode: Switchable): void {
        this._modes.set(name, mode);
    }

    /**
     * @name switch
     * @method
     * @description Chuyển sang một 'Switchable' mới bằng tên của nó.
     * @param {string} name - Tên của mode cần chuyển đến.
     * @param {Context} context - Context của ứng dụng.
     */
    public switch(name: string, context: Context): void {
        const next = this._modes.get(name);
        if (!next) {
            console.error(`Interaction mode "${name}" not found.`);
            return;
        }

        if (this._current) {
            this._current.exit(context);
        }

        this._current = next;
        this._current.enter(context);
    }

    /**
     * @name current
     * @getter
     * @description Trả về chế độ đang hoạt động hiện tại.
     * @returns {Switchable | undefined}
     */
    public get current(): Switchable | undefined {
        return this._current;
    }
}
