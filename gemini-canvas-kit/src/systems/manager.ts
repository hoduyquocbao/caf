// Chú thích: File này định nghĩa lớp 'Manager' cho module 'systems'.
// Lớp này chịu trách nhiệm lưu trữ, quản lý, và thực thi tất cả các 'System'
// theo một thứ tự đã được định trước. Nó đảm bảo rằng logic của ứng dụng
// được thực thi một cách tuần tự và nhất quán trong mỗi chu kỳ của vòng lặp chính.
// Nó cũng quản lý vòng đời của các system bằng cách gọi các phương thức initialize và destroy.

// Nhập các thành phần cần thiết.
import { Service } from '../services/service';   // Nhập 'Service' để đánh dấu đây là một dịch vụ.
import { System, Workspace } from './system'; // Nhập 'System' và placeholder 'Workspace'.

/**
 * @name Manager
 * @class
 * @implements {Service}
 * @description Lớp quản lý và thực thi vòng đời của tất cả các system đã đăng ký.
 */
export class Manager implements Service {
    // Chú thích: Một mảng private và chỉ đọc, chứa các thể hiện của các 'System'
    // theo đúng thứ tự chúng được đăng ký. Thứ tự này rất quan trọng vì nó quyết định
    // trình tự thực thi logic (ví dụ: input system -> physics system -> render system).
    private readonly _systems: System[] = [];

    /**
     * @name register
     * @method
     * @description Thêm một 'System' mới vào danh sách quản lý.
     * @param {System} system - Thể hiện của system cần đăng ký.
     */
    public register(system: System): void {
        // Thêm system vào cuối mảng.
        this._systems.push(system);
    } // Kết thúc phương thức register.

    /**
     * @name initialize
     * @method
     * @description Gọi phương thức `initialize` (nếu có) trên tất cả các system đã đăng ký, theo thứ tự.
     * @param {Workspace} workspace - Tham chiếu đến workspace chính.
     */
    public initialize(workspace: Workspace): void {
        // Lặp qua tất cả các system trong danh sách.
        for (const system of this._systems) {
            // Sử dụng optional chaining (?.) để gọi 'initialize' chỉ khi nó tồn tại.
            system.initialize?.(workspace);
        }
    } // Kết thúc phương thức initialize.

    /**
     * @name update
     * @method
     * @description Gọi phương thức 'update()' của từng system trong mỗi chu kỳ.
     * @param {number} delta - Thời gian delta từ vòng lặp chính.
     * @param {Workspace} workspace - Tham chiếu đến workspace chính.
     */
    public update(delta: number, workspace: Workspace): void {
        // Lặp qua tất cả các system và gọi phương thức update của chúng.
        for (const system of this._systems) {
            // Truyền delta time và workspace cho mỗi system.
            system.update(delta, workspace);
        }
    } // Kết thúc phương thức update.

    /**
     * @name destroy
     * @method
     * @description Gọi phương thức `destroy` (nếu có) trên tất cả các system, theo thứ tự.
     * @param {Workspace} workspace - Tham chiếu đến workspace chính.
     */
    public destroy(workspace: Workspace): void {
        // Lặp qua tất cả các system trong danh sách.
        for (const system of this._systems) {
            // Sử dụng optional chaining (?.) để gọi 'destroy' chỉ khi nó tồn tại.
            system.destroy?.(workspace);
        }
    } // Kết thúc phương thức destroy.
} // Kết thúc lớp Manager.
