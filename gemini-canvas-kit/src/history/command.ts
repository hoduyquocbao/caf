// Chú thích: File này định nghĩa Giao thức (Protocol) 'Command'.
// 'Command' là một mẫu thiết kế (design pattern) hành vi, nó đóng gói một yêu cầu
// hoặc một hành động như một đối tượng. Điều này cho phép chúng ta tách biệt đối tượng
// thực hiện hành động khỏi đối tượng khởi tạo hành động. Trong bối cảnh này, nó là
// nền tảng cho việc xây dựng các hoạt động có thể hoàn tác (undoable operations).

// Nhập 'Context' để các command có thể tương tác với trạng thái của ứng dụng.
import { Context } from '../core/context';

/**
 * @name Command
 * @interface
 * @description Một giao thức định nghĩa một hành động có thể được thực thi ('apply') và hoàn tác ('revert').
 * Bất kỳ hành động nào người dùng thực hiện mà cần có khả năng undo/redo đều phải được gói trong một đối tượng Command.
 */
export interface Command {
    /**
     * @name apply
     * @method
     * @description Thực thi hành động, áp dụng các thay đổi lên 'context'.
     * @param {Context} context - Context của ứng dụng, nơi chứa toàn bộ trạng thái.
     */
    apply(context: Context): void;

    /**
     * @name revert
     * @method
     * @description Hoàn tác hành động, khôi phục 'context' về trạng thái trước khi 'apply' được gọi.
     * @param {Context} context - Context của ứng dụng, nơi chứa toàn bộ trạng thái.
     */
    revert(context: Context): void;
}
