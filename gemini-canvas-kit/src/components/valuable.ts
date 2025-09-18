// Chú thích: File này định nghĩa lớp 'Valuable'.
// 'Valuable' là một component (trait) chứa dữ liệu vào/ra (input/output)
// của một node trong quá trình thực thi workflow. Nó đóng vai trò là "bộ nhớ"
// của node, cho phép dữ liệu có thể chảy từ node này sang node khác thông qua
// các kết nối.

// Nhập các thành phần cần thiết.
import { Anyable } from '../core/anyable'; // Nhập 'Anyable' để đánh dấu đây là một component hợp lệ.
import { Json } from '../utilities/json';   // Nhập kiểu 'Json' để định nghĩa cấu trúc cho dữ liệu I/O.

/**
 * @name Valuable
 * @class
 * @implements {Anyable}
 * @description Một component chứa dữ liệu vào/ra của một node trong quá trình thực thi workflow.
 */
export class Valuable implements Anyable {
    // Chú thích: Một từ điển chứa các giá trị đầu vào mà node nhận được từ các kết nối đến.
    // Key là ID của cổng/anchor đầu vào, value là dữ liệu nhận được.
    public inputs: { [key: string]: Json };

    // Chú thích: Một từ điển chứa các giá trị đầu ra mà node tạo ra sau khi thực thi.
    // Key là ID của cổng/anchor đầu ra, value là dữ liệu được tạo ra.
    public outputs: { [key: string]: Json };

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Valuable.
     * @param {{ [key: string]: Json }} [inputs={}] - Dữ liệu đầu vào ban đầu.
     * @param {{ [key: string]: Json }} [outputs={}] - Dữ liệu đầu ra ban đầu.
     */
    constructor(inputs: { [key: string]: Json } = {}, outputs: { [key: string]: Json } = {}) {
        // Gán giá trị cho dữ liệu đầu vào.
        this.inputs = inputs;
        // Gán giá trị cho dữ liệu đầu ra.
        this.outputs = outputs;
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Valuable.
