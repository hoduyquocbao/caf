// Chú thích: File này định nghĩa lớp 'Persistable'.
// 'Persistable' là một component (trait) hoạt động như một cờ (flag) để kiểm soát
// việc một entity có được lưu vào file hay không khi người dùng thực hiện thao tác lưu.
// Điều này rất hữu ích để phân biệt giữa các đối tượng cốt lõi của sơ đồ (cần được lưu)
// và các đối tượng tạm thời chỉ tồn tại trên UI (ví dụ: các handle điều khiển,
// các vùng chọn tạm thời) không cần phải được lưu lại.

// Nhập 'Anyable' để đánh dấu đây là một component hợp lệ.
import { Anyable } from '../core/anyable';

/**
 * @name Persistable
 * @class
 * @implements {Anyable}
 * @description Một trait cho phép kiểm soát việc một entity có được lưu vào file hay không.
 */
export class Persistable implements Anyable {
    // Chú thích: Một cờ boolean.
    // Nếu là 'true', entity và các component của nó sẽ được serialization system xử lý và lưu lại.
    // Nếu là 'false', entity sẽ bị bỏ qua trong quá trình lưu.
    public flag: boolean;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Persistable.
     * @param {boolean} [flag=true] - Trạng thái cho phép lưu ban đầu, mặc định là 'true' (được phép lưu).
     */
    constructor(flag: boolean = true) {
        // Gán giá trị cho cờ cho phép lưu.
        this.flag = flag;
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Persistable.
