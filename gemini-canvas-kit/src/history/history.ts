// Chú thích: File này định nghĩa lớp 'History'.
// Lớp 'History' quản lý hai ngăn xếp (stack) cho các hành động undo và redo.
// Nó cung cấp một API đơn giản để ghi lại các hành động mới, hoàn tác hành động
// cuối cùng, và làm lại hành động vừa được hoàn tác. Nó hoạt động như một dịch vụ
// trung tâm cho chức năng undo/redo của toàn bộ ứng dụng.

// Nhập các thành phần cần thiết.
import { Context } from '../core/context';     // Nhập 'Context' để truyền vào các command.
import { Service } from '../services/service'; // Nhập 'Service' để đánh dấu đây là một dịch vụ.
import { Command } from './command';           // Nhập giao thức 'Command'.

/**
 * @name History
 * @class
 * @implements {Service}
 * @description Lớp quản lý hai ngăn xếp (stack) cho các hành động undo và redo.
 */
export class History implements Service {
    // Chú thích: Ngăn xếp chứa các command đã được thực thi và có thể hoàn tác.
    private _undo: Command[] = [];
    // Chú thích: Ngăn xếp chứa các command đã bị hoàn tác và có thể thực hiện lại.
    private _redo: Command[] = [];
    // Chú thích: Thuộc tính chỉ đọc, giới hạn số lượng hành động có thể undo để tránh sử dụng bộ nhớ vô hạn.
    private readonly _limit: number;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp History.
     * @param {number} [limit=100] - Số lượng hành động tối đa có thể lưu trong lịch sử undo.
     */
    constructor(limit: number = 100) {
        // Gán giá trị cho giới hạn.
        this._limit = limit;
    }

    /**
     * @name record
     * @method
     * @description Ghi lại một command mới. Hành động này sẽ thực thi command,
     * thêm nó vào ngăn xếp undo, và xóa sạch ngăn xếp redo.
     * @param {Command} command - Command cần ghi lại.
     * @param {Context} context - Context của ứng dụng.
     */
    public record(command: Command, context: Context): void {
        // Thực thi hành động của command.
        command.apply(context);
        // Đẩy command vào ngăn xếp undo.
        this._undo.push(command);
        // Bất kỳ hành động mới nào cũng sẽ làm cho lịch sử redo trở nên không hợp lệ.
        this._redo = [];
        // Nếu ngăn xếp undo vượt quá giới hạn,
        if (this._undo.length > this._limit) {
            // thì loại bỏ hành động cũ nhất.
            this._undo.shift();
        }
    } // Kết thúc phương thức record.

    /**
     * @name undo
     * @method
     * @description Hoàn tác hành động cuối cùng.
     * @param {Context} context - Context của ứng dụng.
     */
    public undo(context: Context): void {
        // Lấy command cuối cùng từ ngăn xếp undo.
        const command = this._undo.pop();
        // Nếu có command để undo,
        if (command) {
            // thì hoàn tác nó.
            command.revert(context);
            // và chuyển nó sang ngăn xếp redo.
            this._redo.push(command);
        }
    } // Kết thúc phương thức undo.

    /**
     * @name redo
     * @method
     * @description Làm lại hành động vừa được hoàn tác.
     * @param {Context} context - Context của ứng dụng.
     */
    public redo(context: Context): void {
        // Lấy command cuối cùng từ ngăn xếp redo.
        const command = this._redo.pop();
        // Nếu có command để redo,
        if (command) {
            // thì thực thi lại nó.
            command.apply(context);
            // và chuyển nó trở lại ngăn xếp undo.
            this._undo.push(command);
        }
    } // Kết thúc phương thức redo.
} // Kết thúc lớp History.
