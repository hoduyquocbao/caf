// Chú thích: File này định nghĩa lớp 'Composite'.
// 'Composite' là một triển khai của Commandable, cho phép nhóm nhiều Commandable con
// thành một thao tác undo/redo duy nhất.

// Nhập các thành phần cần thiết.
import { Context } from '../core/context';
// Nhập protocol đã được đổi tên.
import { Commandable } from './commandable';

/**
 * @name Composite
 * @class
 * @implements {Commandable}
 * @description Một Commandable đặc biệt có thể chứa và thực thi một danh sách các Commandable khác.
 */
export class Composite implements Commandable {
    // Chú thích: Danh sách các commandable con sẽ được thực thi hoặc hoàn tác.
    private readonly _commands: Commandable[];

    /**
     * @constructor
     * @param {Commandable[]} [commands=[]] - Một mảng các commandable con.
     */
    constructor(commands: Commandable[] = []) {
        this._commands = commands;
    }

    /**
     * @name apply
     * @method
     * @description Thực thi tất cả các commandable con theo thứ tự.
     * @param {Context} context - Context của ứng dụng.
     */
    public apply(context: Context): void {
        for (const command of this._commands) {
            command.apply(context);
        }
    }

    /**
     * @name revert
     * @method
     * @description Hoàn tác tất cả các commandable con theo thứ tự ngược lại.
     * @param {Context} context - Context của ứng dụng.
     */
    public revert(context: Context): void {
        for (const command of [...this._commands].reverse()) {
            command.revert(context);
        }
    }
}
