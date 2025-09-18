// Chú thích: File này định nghĩa lớp 'Manager' cho module 'plugins'.
// Lớp này chịu trách nhiệm quản lý vòng đời của các plugin, bao gồm việc
// đăng ký, tải (load), dỡ bỏ (unload), và gỡ đăng ký. Nó đảm bảo rằng các plugin
// được tích hợp và loại bỏ khỏi hệ thống một cách an toàn và có kiểm soát.

// Nhập các thành phần cần thiết.
import { Service } from '../services/service';   // Nhập 'Service' để đánh dấu đây là một dịch vụ.
import { Plugin, Workspace } from './plugin'; // Nhập 'Plugin' và placeholder 'Workspace'.

/**
 * @name Manager
 * @class
 * @implements {Service}
 * @description Lớp quản lý vòng đời của các plugin.
 */
export class Manager implements Service {
    // Chú thích: Một Map private và chỉ đọc, lưu trữ các plugin đã được tải.
    // Key là tên định danh của plugin, value là thể hiện của plugin.
    private readonly _plugins: Map<string, Plugin> = new Map();

    /**
     * @name register
     * @method
     * @description Đăng ký và ngay lập tức tải một plugin vào hệ thống.
     * Đây là phương pháp được ưu tiên trong môi trường web, nơi các plugin thường được import tĩnh.
     * @param {Plugin} plugin - Thể hiện của plugin cần đăng ký.
     * @param {Workspace} workspace - Tham chiếu đến workspace chính để truyền cho plugin.
     */
    public register(plugin: Plugin, workspace: Workspace): void {
        // Kiểm tra xem plugin đã được đăng ký trước đó chưa để tránh trùng lặp.
        if (this._plugins.has(plugin.name)) {
            // Ghi cảnh báo nếu đã tồn tại.
            console.warn(`Plugin "${plugin.name}" đã được đăng ký.`);
            // Không thực hiện gì thêm.
            return;
        }
        // Lưu plugin vào Map.
        this._plugins.set(plugin.name, plugin);
        // Gọi phương thức 'load' của plugin để nó tự khởi tạo.
        plugin.load(workspace);
    } // Kết thúc phương thức register.

    /**
     * @name unregister
     * @method
     * @description Dỡ bỏ và gỡ đăng ký một plugin khỏi hệ thống.
     * @param {string} name - Tên của plugin cần gỡ.
     * @param {Workspace} workspace - Tham chiếu đến workspace chính để truyền cho plugin.
     */
    public unregister(name: string, workspace: Workspace): void {
        // Tìm plugin trong Map.
        const plugin = this._plugins.get(name);
        // Nếu plugin tồn tại,
        if (plugin) {
            // thì gọi phương thức 'unload' của nó để dọn dẹp.
            plugin.unload(workspace);
            // Sau đó xóa nó khỏi Map.
            this._plugins.delete(name);
        }
    } // Kết thúc phương thức unregister.
} // Kết thúc lớp Manager.
