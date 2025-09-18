// Chú thích: File này định nghĩa Giao thức (Protocol) 'Commandable'.
// 'Commandable' là một mẫu thiết kế hành vi, đóng gói một yêu cầu như một đối tượng,
// qua đó hỗ trợ các hoạt động có thể hoàn tác. Tên 'Commandable' tuân thủ
// quy tắc hậu tố '-able' cho các protocol.

// Nhập 'Context' để các command có thể tương tác với trạng thái của ứng dụng.
import { Context } from '../core/context';

/**
 * @name Commandable
 * @interface
 * @description Một giao thức định nghĩa một hành động có thể được thực thi ('apply') và hoàn tác ('revert').
 */
export interface Commandable {
    /**
     * @name apply
     * @method
     * @description Thực thi hành động, áp dụng các thay đổi lên 'context'.
     * @param {Context} context - Context của ứng dụng.
     */
    apply(context: Context): void;

    /**
     * @name revert
     * @method
     * @description Hoàn tác hành động, khôi phục 'context' về trạng thái trước khi 'apply' được gọi.
     * @param {Context} context - Context của ứng dụng.
     */
    revert(context: Context): void;
}
