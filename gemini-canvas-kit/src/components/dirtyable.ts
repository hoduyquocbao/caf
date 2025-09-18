// Chú thích: File này định nghĩa lớp 'Dirtyable'.
// 'Dirtyable' là một component (trait) tối ưu hóa hiệu năng. Nó được dùng để
// đánh dấu rằng một entity đã bị thay đổi (trở nên "bẩn" - dirty) và cần được
// các system khác (như rendering, validation, spatial index) xử lý lại.
// Thay vì phải quét toàn bộ các entity trong mỗi chu kỳ, các system chỉ cần
// tìm các entity có cờ 'Dirtyable' là 'true', xử lý chúng, và sau đó đặt lại cờ về 'false'.
// Điều này giúp giảm đáng kể khối lượng công việc tính toán.

// Nhập 'Anyable' để đánh dấu đây là một component hợp lệ.
import { Anyable } from '../core/anyable';

/**
 * @name Dirtyable
 * @class
 * @implements {Anyable}
 * @description Một trait tối ưu hóa, dùng để đánh dấu rằng một entity đã bị thay đổi và cần được xử lý lại.
 */
export class Dirtyable implements Anyable {
    // Chú thích: Một cờ boolean.
    // Nếu là 'true', entity đã bị thay đổi và cần được xử lý.
    // Các system làm thay đổi entity (ví dụ: move system) sẽ đặt cờ này thành 'true'.
    // Các system xử lý entity (ví dụ: render system) sẽ đặt lại cờ này về 'false' sau khi hoàn tất.
    public flag: boolean;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Dirtyable.
     * @param {boolean} [flag=true] - Trạng thái "bẩn" ban đầu. Mặc định là 'true' để entity mới tạo sẽ được xử lý ngay lập tức.
     */
    constructor(flag: boolean = true) {
        // Gán giá trị cho cờ "bẩn".
        this.flag = flag;
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Dirtyable.
