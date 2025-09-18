// Chú thích: File này định nghĩa lớp 'Manager' cho module 'interaction'.
// Lớp này quản lý một máy trạng thái (state machine) cho các tương tác của người dùng.
// Nó chịu trách nhiệm đăng ký các 'Mode' (chế độ) khác nhau và điều khiển việc
// chuyển đổi giữa chúng, đảm bảo rằng tại mỗi thời điểm chỉ có một chế độ đang hoạt động,
// qua đó giúp quản lý logic tương tác một cách mạch lạc và có tổ chức.

// Nhập các thành phần cần thiết.
import { Context } from '../core/context';     // Nhập 'Context' để truyền vào các phương thức của Mode.
import { Service } from '../services/service'; // Nhập 'Service' để đánh dấu đây là một dịch vụ.
import { Mode } from './mode';                 // Nhập giao thức 'Mode' để quản lý.

/**
 * @name Manager
 * @class
 * @implements {Service}
 * @description Lớp quản lý việc chuyển đổi giữa các 'Mode' tương tác khác nhau.
 */
export class Manager implements Service {
    // Chú thích: Một Map private và chỉ đọc, ánh xạ từ tên của chế độ (chuỗi) tới một thể hiện của 'Mode'.
    private readonly _modes: Map<string, Mode> = new Map();

    // Chú thích: Thuộc tính private, giữ tham chiếu đến 'Mode' đang hoạt động hiện tại.
    private _current: Mode | undefined;

    /**
     * @name register
     * @method
     * @description Đăng ký một chế độ tương tác mới với manager.
     * @param {string} name - Tên định danh cho chế độ (ví dụ: 'select', 'pan').
     * @param {Mode} mode - Thể hiện của chế độ cần đăng ký.
     */
    public register(name: string, mode: Mode): void {
        // Đặt chế độ vào Map với tên của nó làm key.
        this._modes.set(name, mode);
    } // Kết thúc phương thức register.

    /**
     * @name switch
     * @method
     * @description Chuyển sang một 'Mode' mới bằng tên của nó.
     * Phương thức này sẽ gọi 'exit()' trên mode cũ (nếu có) và 'enter()' trên mode mới.
     * @param {string} name - Tên của mode cần chuyển đến.
     * @param {Context} context - Context của ứng dụng, cần thiết cho các phương thức enter/exit.
     */
    public switch(name: string, context: Context): void {
        // Tìm chế độ tiếp theo trong Map.
        const next = this._modes.get(name);
        // Nếu không tìm thấy chế độ, ghi lỗi và thoát.
        if (!next) {
            // Ghi lỗi ra console để giúp gỡ lỗi.
            console.error(`Interaction mode "${name}" not found.`);
            // Dừng thực thi.
            return;
        }

        // Nếu có một chế độ đang hoạt động,
        if (this._current) {
            // gọi phương thức exit của nó để dọn dẹp.
            this._current.exit(context);
        }

        // Cập nhật chế độ hiện tại thành chế độ mới.
        this._current = next;
        // Gọi phương thức enter của chế độ mới để khởi tạo.
        this._current.enter(context);
    } // Kết thúc phương thức switch.

    /**
     * @name current
     * @getter
     * @description Cung cấp quyền truy cập chỉ đọc vào chế độ đang hoạt động hiện tại.
     * @returns {Mode | undefined} - Trả về chế độ hiện tại hoặc undefined nếu chưa có chế độ nào được kích hoạt.
     */
    public get current(): Mode | undefined {
        // Trả về giá trị của thuộc tính private _current.
        return this._current;
    } // Kết thúc getter.
} // Kết thúc lớp Manager.
