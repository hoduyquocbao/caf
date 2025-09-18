// Chú thích: File này định nghĩa Giao thức (Protocol) 'Adaptable'.
// 'Adaptable' định nghĩa một giao diện chung cho các phương thức lưu trữ khác nhau.
// Tên 'Adaptable' tuân thủ quy tắc hậu tố '-able' cho các protocol.

// Nhập lớp 'Snapshot' để sử dụng làm kiểu dữ liệu cho việc lưu và tải.
import { Snapshot } from './snapshot';

/**
 * @name Adaptable
 * @interface
 * @description Một giao thức định nghĩa giao diện cho một phương thức lưu trữ có thể thích ứng.
 */
export interface Adaptable {
    /**
     * @name save
     * @method
     * @description Ghi một 'Snapshot' vào một nơi lưu trữ.
     * @param {Snapshot} snapshot - Đối tượng snapshot chứa dữ liệu cần lưu.
     * @param {string} path - Định danh cho nơi lưu trữ.
     * @returns {Promise<void>} - Một promise hoàn thành khi việc lưu trữ kết thúc.
     */
    save(snapshot: Snapshot, path: string): Promise<void>;

    /**
     * @name load
     * @method
     * @description Đọc và trả về một 'Snapshot' từ nơi lưu trữ.
     * @param {string} path - Định danh của nơi lưu trữ cần đọc.
     * @returns {Promise<Snapshot>} - Một promise chứa đối tượng Snapshot đã được tải.
     */
    load(path: string): Promise<Snapshot>;
}
