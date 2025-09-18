// Chú thích: File này định nghĩa lớp 'Connectable'.
// 'Connectable' là một component (trait) cho phép một entity có các điểm neo ('Anchor')
// để các entity khác (thường là các cạnh - 'Linkable' entities) có thể kết nối vào.
// Nó quản lý một danh sách các điểm đầu vào (inputs) và đầu ra (outputs).

// Nhập các thành phần cần thiết.
import { Anyable } from '../core/anyable'; // Nhập 'Anyable' để đánh dấu đây là một component hợp lệ.
import { Anchor } from './anchor';       // Nhập lớp 'Anchor' để sử dụng trong danh sách các điểm kết nối.

/**
 * @name Connectable
 * @class
 * @implements {Anyable}
 * @description Một component cho phép entity có các điểm neo để tạo kết nối.
 */
export class Connectable implements Anyable {
    // Chú thích: Một danh sách các đối tượng 'Anchor' được định nghĩa là điểm nhận kết nối (đầu vào).
    public readonly inputs: Anchor[];

    // Chú thích: Một danh sách các đối tượng 'Anchor' được định nghĩa là điểm bắt đầu kết nối (đầu ra).
    public readonly outputs: Anchor[];

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Connectable.
     * @param {Anchor[]} [inputs=[]] - Danh sách các điểm neo đầu vào, mặc định là một mảng rỗng.
     * @param {Anchor[]} [outputs=[]] - Danh sách các điểm neo đầu ra, mặc định là một mảng rỗng.
     */
    constructor(inputs: Anchor[] = [], outputs: Anchor[] = []) {
        // Gán giá trị cho danh sách các điểm neo đầu vào.
        this.inputs = inputs;
        // Gán giá trị cho danh sách các điểm neo đầu ra.
        this.outputs = outputs;
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Connectable.
