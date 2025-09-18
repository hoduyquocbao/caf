// Chú thích: File này định nghĩa lớp 'Manager' cho module 'plugins'.
// Lớp này chịu trách nhiệm quản lý vòng đời của các plugin (Pluggable).

// Nhập các thành phần cần thiết.
import { Servicable } from '../services'; // Nhập protocol đã được đổi tên.
import { Pluggable, Workspace } from './pluggable';

/**
 * @name Manager
 * @class
 * @implements {Servicable}
 * @description Lớp quản lý vòng đời của các plugin.
 */
export class Manager implements Servicable {
    private readonly _plugins: Map<string, Pluggable> = new Map();

    /**
     * @name register
     * @method
     * @description Đăng ký và ngay lập tức tải một plugin.
     * @param {Pluggable} plugin - Thể hiện của plugin cần đăng ký.
     * @param {Workspace} workspace - Tham chiếu đến workspace chính.
     */
    public register(plugin: Pluggable, workspace: Workspace): void {
        if (this._plugins.has(plugin.name)) {
            console.warn(`Plugin "${plugin.name}" đã được đăng ký.`);
            return;
        }
        this._plugins.set(plugin.name, plugin);
        plugin.load(workspace);
    }

    /**
     * @name unregister
     * @method
     * @description Dỡ bỏ và gỡ đăng ký một plugin.
     * @param {string} name - Tên của plugin cần gỡ.
     * @param {Workspace} workspace - Tham chiếu đến workspace chính.
     */
    public unregister(name: string, workspace: Workspace): void {
        const plugin = this._plugins.get(name);
        if (plugin) {
            plugin.unload(workspace);
            this._plugins.delete(name);
        }
    }
}
