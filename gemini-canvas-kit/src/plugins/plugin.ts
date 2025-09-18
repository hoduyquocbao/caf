// Chú thích: File này định nghĩa Giao thức (Protocol) 'Plugin'.
// 'Plugin' là một cơ chế để mở rộng chức năng của toolkit một cách an toàn và có tổ chức.
// Mỗi plugin là một gói chức năng độc lập có thể được tải vào và dỡ bỏ khỏi ứng dụng,
// cho phép tùy biến sâu rộng mà không cần thay đổi mã nguồn lõi. Ví dụ: một plugin
// có thể thêm các loại node mới, các system mới, hoặc các chế độ tương tác mới.

// Nhập lớp 'Workspace' thực sự để sử dụng làm kiểu tham chiếu.
import { Workspace } from '../workspace/workspace';

/**
 * @name Plugin
 * @interface
 * @description Một giao thức mà tất cả các plugin phải triển khai.
 */
export interface Plugin {
    /**
     * @property {string} name
     * @description Thuộc tính chỉ đọc, là tên định danh duy nhất cho plugin.
     */
    readonly name: string;

    /**
     * @name load
     * @method
     * @description Được gọi một lần khi plugin được tải bởi Plugin Manager.
     * Plugin sẽ sử dụng tham số 'workspace' để truy cập các manager khác
     * và đăng ký các thành phần mới của nó (ví dụ: đăng ký 'Runner' mới vào 'Simulation Engine').
     * @param {Workspace} workspace - Tham chiếu đến workspace chính của ứng dụng.
     */
    load(workspace: Workspace): void;

    /**
     * @name unload
     * @method
     * @description Được gọi một lần khi plugin được gỡ bỏ.
     * Plugin phải chịu trách nhiệm dọn dẹp tất cả các tài nguyên, listener,
     * hoặc các thay đổi mà nó đã thực hiện trong phương thức 'load'.
     * @param {Workspace} workspace - Tham chiếu đến workspace chính của ứng dụng.
     */
    unload(workspace: Workspace): void;
}
