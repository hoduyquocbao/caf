// Chú thích: File này định nghĩa lớp 'Asynchronousable'.
// 'Asynchronousable' là một component (trait) đánh dấu rằng việc thực thi
// của một entity là bất đồng bộ. Khi 'Simulation Engine' gặp một entity có
// component này, nó sẽ không chờ kết quả ngay lập tức mà sẽ tiếp tục
// các công việc khác và chờ một tín hiệu (callback, promise) hoàn thành sau.

// Nhập 'Anyable' để đánh dấu đây là một component hợp lệ.
import { Anyable } from '../core/anyable';

/**
 * @name Asynchronousable
 * @class
 * @implements {Anyable}
 * @description Một trait đánh dấu rằng việc thực thi của một entity là bất đồng bộ.
 */
export class Asynchronousable implements Anyable {
    // Chú thích: Một cờ boolean.
    // Nếu là 'true', 'Runner' của entity này sẽ được thực thi một cách bất đồng bộ.
    // 'Simulation Engine' sẽ không block luồng chính để chờ kết quả.
    public flag: boolean;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Asynchronousable.
     * @param {boolean} [flag=true] - Trạng thái bất đồng bộ, mặc định là 'true'.
     */
    constructor(flag: boolean = true) {
        // Gán giá trị cho cờ bất đồng bộ.
        this.flag = flag;
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Asynchronousable.
