// Chú thích: File này định nghĩa lớp 'History'.
// Lớp 'History' quản lý hai ngăn xếp (stack) cho các hành động undo và redo.

// Nhập các thành phần cần thiết.
import { Context } from '../core/context';
import { Servicable } from '../services'; // Nhập protocol đã được đổi tên
import { Commandable } from './commandable';

/**
 * @name History
 * @class
 * @implements {Servicable}
 * @description Lớp quản lý hai ngăn xếp (stack) cho các hành động undo và redo.
 */
export class History implements Servicable {
    private _undo: Commandable[] = [];
    private _redo: Commandable[] = [];
    private readonly _limit: number;

    /**
     * @constructor
     * @param {number} [limit=100] - Giới hạn số lượng hành động có thể undo.
     */
    constructor(limit: number = 100) {
        this._limit = limit;
    }

    /**
     * @name record
     * @method
     * @description Ghi lại một commandable mới.
     * @param {Commandable} command - Commandable cần ghi lại.
     * @param {Context} context - Context của ứng dụng.
     */
    public record(command: Commandable, context: Context): void {
        command.apply(context);
        this._undo.push(command);
        this._redo = [];
        if (this._undo.length > this._limit) {
            this._undo.shift();
        }
    }

    /**
     * @name undo
     * @method
     * @description Hoàn tác hành động cuối cùng.
     * @param {Context} context - Context của ứng dụng.
     */
    public undo(context: Context): void {
        const command = this._undo.pop();
        if (command) {
            command.revert(context);
            this._redo.push(command);
        }
    }

    /**
     * @name redo
     * @method
     * @description Làm lại hành động vừa được hoàn tác.
     * @param {Context} context - Context của ứng dụng.
     */
    public redo(context: Context): void {
        const command = this._redo.pop();
        if (command) {
            command.apply(context);
            this._undo.push(command);
        }
    }
}
