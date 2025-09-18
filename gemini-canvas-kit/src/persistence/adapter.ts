// Chú thích: File này định nghĩa Giao thức (Protocol) 'Adapter'.
// 'Adapter' là một mẫu thiết kế cấu trúc, cho phép các đối tượng có giao diện
// không tương thích có thể làm việc cùng nhau. Trong bối cảnh này, nó định nghĩa
// một giao diện chung và trừu tượng cho các phương thức lưu trữ khác nhau.
// Ví dụ, chúng ta có thể có 'LocalStorageAdapter', 'FileAdapter', 'ApiAdapter',
// tất cả đều triển khai giao thức này.

// Nhập lớp 'Snapshot' để sử dụng làm kiểu dữ liệu cho việc lưu và tải.
import { Snapshot } from './snapshot';

/**
 * @name Adapter
 * @interface
 * @description Một giao thức định nghĩa giao diện cho một phương thức lưu trữ cụ thể (ví dụ: localStorage, file system).
 */
export interface Adapter {
    /**
     * @name save
     * @method
     * @description Ghi một đối tượng 'Snapshot' vào một nơi lưu trữ.
     * Phương thức này là bất đồng bộ (async) để hỗ trợ các hoạt động I/O không chặn luồng chính.
     * @param {Snapshot} snapshot - Đối tượng snapshot chứa dữ liệu cần lưu.
     * @param {string} path - Định danh cho nơi lưu trữ (ví dụ: key trong localStorage, tên file).
     * @returns {Promise<void>} - Một promise hoàn thành khi việc lưu trữ kết thúc.
     */
    save(snapshot: Snapshot, path: string): Promise<void>;

    /**
     * @name load
     * @method
     * @description Đọc và trả về một đối tượng 'Snapshot' từ nơi lưu trữ.
     * Phương thức này là bất đồng bộ (async) để hỗ trợ các hoạt động I/O.
     * @param {string} path - Định danh của nơi lưu trữ cần đọc.
     * @returns {Promise<Snapshot>} - Một promise chứa đối tượng Snapshot đã được tải.
     */
    load(path: string): Promise<Snapshot>;
}
