// Chú thích: File này định nghĩa lớp 'Stateable'.
// 'Stateable' là một component (trait) được sử dụng để quản lý trạng thái nội tại
// của một entity trong một quy trình hoặc một máy trạng thái (state machine).
// Ví dụ, nó có thể theo dõi trạng thái thực thi của một node trong một workflow
// ('idle', 'running', 'success', 'failed').

// Nhập 'Anyable' để đánh dấu đây là một component hợp lệ.
import { Anyable } from '../core/anyable';

/**
 * @name Stateable
 * @class
 * @implements {Anyable}
 * @description Một component dùng để quản lý trạng thái nội tại của một entity.
 */
export class Stateable implements Anyable {
    // Chú thích: Một chuỗi biểu diễn trạng thái hiện tại của entity.
    // Các giá trị của chuỗi này nên được quản lý bởi một hệ thống hoặc enum cấp cao hơn.
    public state: string;

    // Chú thích: Một chuỗi tùy chọn, chứa thông báo lỗi chi tiết nếu trạng thái là 'failed'.
    // Nó sẽ là 'undefined' hoặc 'null' nếu không có lỗi.
    public error?: string;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Stateable.
     * @param {string} [state='idle'] - Trạng thái ban đầu của entity, mặc định là 'idle' (nhàn rỗi).
     * @param {string} [error] - Thông báo lỗi ban đầu (tùy chọn).
     */
    constructor(state: string = 'idle', error?: string) {
        // Gán giá trị cho trạng thái.
        this.state = state;
        // Gán giá trị cho thông báo lỗi.
        this.error = error;
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Stateable.
