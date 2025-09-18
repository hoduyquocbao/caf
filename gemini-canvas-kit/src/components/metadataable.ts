// Chú thích: File này định nghĩa lớp 'Metadataable'.
// 'Metadataable' là một component (trait) chứa các thông tin meta về một entity.
// Các thông tin này không ảnh hưởng trực tiếp đến logic nghiệp vụ hay cách hiển thị,
// nhưng rất hữu ích cho việc quản lý, theo dõi, và gỡ lỗi (debugging).
// Ví dụ: ai đã tạo entity, và tạo vào lúc nào.

// Nhập 'Anyable' để đánh dấu đây là một component hợp lệ.
import { Anyable } from '../core/anyable';

/**
 * @name Metadataable
 * @class
 * @implements {Anyable}
 * @description Một component chứa các thông tin meta về một entity.
 */
export class Metadataable implements Anyable {
    // Chú thích: Thuộc tính chỉ đọc, lưu trữ ID của người dùng hoặc tiến trình đã tạo ra entity.
    public readonly creator: string;

    // Chú thích: Thuộc tính chỉ đọc, lưu trữ dấu thời gian (timestamp) Unix (miliseconds) ghi lại thời điểm entity được tạo.
    public readonly created: number;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Metadataable.
     * @param {string} [creator='unknown'] - ID của người tạo, mặc định là 'unknown'.
     * @param {number} [created] - Dấu thời gian tạo. Nếu không được cung cấp, mặc định là thời gian hiện tại.
     */
    constructor(creator: string = 'unknown', created?: number) {
        // Gán giá trị cho người tạo.
        this.creator = creator;
        // Gán giá trị cho dấu thời gian tạo. Nếu không có, sử dụng thời gian hiện tại.
        this.created = created ?? Date.now();
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Metadataable.
