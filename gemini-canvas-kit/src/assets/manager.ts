// Chú thích: File này định nghĩa lớp 'Manager' cho module 'assets'.
// Lớp này chịu trách nhiệm quản lý các tài sản của ứng dụng.

// Nhập các thành phần cần thiết.
import { Servicable } from '../services'; // Nhập protocol đã được đổi tên.
import { Style } from './style';

/**
 * @name Manager
 * @class
 * @implements {Servicable}
 * @description Lớp quản lý tài sản, chịu trách nhiệm đăng ký và truy xuất các style.
 */
export class Manager implements Servicable {
    private readonly _styles: Map<string, Style> = new Map();

    /**
     * @name register
     * @method
     * @description Đăng ký một đối tượng 'Style' mới với manager.
     * @param {Style} style - Đối tượng style cần đăng ký.
     */
    public register(style: Style): void {
        this._styles.set(style.id, style);
    }

    /**
     * @name fetch
     * @method
     * @description Truy xuất một đối tượng 'Style' dựa trên 'id' của nó.
     * @param {string} id - ID của style cần truy xuất.
     * @returns {Style | undefined} - Trả về đối tượng Style nếu tìm thấy.
     */
    public fetch(id: string): Style | undefined {
        return this._styles.get(id);
    }
}
