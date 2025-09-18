// Chú thích: File này định nghĩa Giao thức (Protocol) 'Pluggable'.
// 'Pluggable' là một cơ chế để mở rộng chức năng của toolkit một cách an toàn và có tổ chức.
// Tên 'Pluggable' tuân thủ quy tắc hậu tố '-able' cho các protocol.

// Nhập lớp 'Workspace' thực sự để sử dụng làm kiểu tham chiếu.
import { Workspace } from '../workspace/workspace';

/**
 * @name Pluggable
 * @interface
 * @description Một giao thức mà tất cả các plugin có thể cắm vào phải triển khai.
 */
export interface Pluggable {
    /**
     * @property {string} name
     * @description Thuộc tính chỉ đọc, là tên định danh duy nhất cho plugin.
     */
    readonly name: string;

    /**
     * @name load
     * @method
     * @description Được gọi một lần khi plugin được tải bởi Plugin Manager.
     * @param {Workspace} workspace - Tham chiếu đến workspace chính của ứng dụng.
     */
    load(workspace: Workspace): void;

    /**
     * @name unload
     * @method
     * @description Được gọi một lần khi plugin được gỡ bỏ.
     * @param {Workspace} workspace - Tham chiếu đến workspace chính của ứng dụng.
     */
    unload(workspace: Workspace): void;
}
