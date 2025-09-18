// Chú thích: File này định nghĩa lớp 'Composite'.
// 'Composite' là một triển khai của mẫu thiết kế Command, và nó cũng là một ví dụ
// của mẫu thiết kế Composite. Nó cho phép nhóm nhiều đối tượng Command con
// thành một thao tác undo/redo duy nhất. Ví dụ, việc di chuyển nhiều đối tượng
// cùng lúc có thể được gói trong một Composite Command, cho phép người dùng hoàn tác
// toàn bộ hành động di chuyển chỉ bằng một lần Undo.

// Nhập các thành phần cần thiết.
import { Context } from '../core/context'; // Nhập 'Context' để truyền vào các command con.
import { Command } from './command';       // Nhập giao thức 'Command' để triển khai và để chứa trong danh sách.

/**
 * @name Composite
 * @class
 * @implements {Command}
 * @description Một Command đặc biệt có thể chứa và thực thi một danh sách các Command khác như một đơn vị duy nhất.
 */
export class Composite implements Command {
    // Chú thích: Thuộc tính private và chỉ đọc, là một danh sách các command con sẽ được thực thi hoặc hoàn tác.
    private readonly _commands: Command[];

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Composite.
     * @param {Command[]} [commands=[]] - Một mảng các command con, mặc định là một mảng rỗng.
     */
    constructor(commands: Command[] = []) {
        // Gán giá trị cho danh sách các command con.
        this._commands = commands;
    } // Kết thúc hàm khởi tạo.

    /**
     * @name apply
     * @method
     * @description Thực thi tất cả các command con theo thứ tự đã cung cấp.
     * @param {Context} context - Context của ứng dụng.
     */
    public apply(context: Context): void {
        // Lặp qua và áp dụng từng command con.
        for (const command of this._commands) {
            command.apply(context);
        }
    } // Kết thúc phương thức apply.

    /**
     * @name revert
     * @method
     * @description Hoàn tác tất cả các command con theo thứ tự ngược lại.
     * Việc hoàn tác theo thứ tự ngược là cực kỳ quan trọng để đảm bảo trạng thái được khôi phục chính xác.
     * @param {Context} context - Context của ứng dụng.
     */
    public revert(context: Context): void {
        // Tạo một bản sao của mảng và đảo ngược nó trước khi lặp.
        // Điều này đảm bảo rằng hành động cuối cùng được thực hiện sẽ là hành động đầu tiên được hoàn tác.
        for (const command of [...this._commands].reverse()) {
            command.revert(context);
        }
    } // Kết thúc phương thức revert.
} // Kết thúc lớp Composite.
