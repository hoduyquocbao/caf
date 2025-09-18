// Chú thích: File này định nghĩa lớp 'Manager' cho module 'systems'.
// Lớp này chịu trách nhiệm lưu trữ, quản lý, và thực thi tất cả các 'System'.

// Nhập các thành phần cần thiết.
import { Servicable } from '../services'; // Nhập protocol đã được đổi tên.
import { System, Workspace } from './system';

/**
 * @name Manager
 * @class
 * @implements {Servicable}
 * @description Lớp quản lý và thực thi vòng đời của tất cả các system.
 */
export class Manager implements Servicable {
    private readonly _systems: System[] = [];

    /**
     * @name register
     * @method
     * @description Thêm một 'System' mới vào danh sách quản lý.
     * @param {System} system - Thể hiện của system cần đăng ký.
     */
    public register(system: System): void {
        this._systems.push(system);
    }

    /**
     * @name initialize
     * @method
     * @description Gọi phương thức `initialize` trên tất cả các system.
     * @param {Workspace} workspace - Tham chiếu đến workspace chính.
     */
    public initialize(workspace: Workspace): void {
        for (const system of this._systems) {
            system.initialize?.(workspace);
        }
    }

    /**
     * @name update
     * @method
     * @description Gọi phương thức 'update()' của từng system.
     * @param {number} delta - Thời gian delta từ vòng lặp chính.
     * @param {Workspace} workspace - Tham chiếu đến workspace chính.
     */
    public update(delta: number, workspace: Workspace): void {
        for (const system of this._systems) {
            system.update(delta, workspace);
        }
    }

    /**
     * @name destroy
     * @method
     * @description Gọi phương thức `destroy` trên tất cả các system.
     * @param {Workspace} workspace - Tham chiếu đến workspace chính.
     */
    public destroy(workspace: Workspace): void {
        for (const system of this._systems) {
            system.destroy?.(workspace);
        }
    }
}
