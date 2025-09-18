// Chú thích: File này định nghĩa lớp 'Executableable'.
// 'Executableable' là một component (trait) đánh dấu rằng một entity (thường là một node
// trong workflow) đại diện cho một hành động có thể được thực thi bởi
// 'Simulation Engine'. Nó chứa một tham chiếu đến logic thực thi cụ thể.

// Nhập 'Anyable' để đánh dấu đây là một component hợp lệ.
import { Anyable } from '../core/anyable';

/**
 * @name Executableable
 * @class
 * @implements {Anyable}
 * @description Một trait đánh dấu rằng một entity đại diện cho một hành động có thể được thực thi.
 */
export class Executableable implements Anyable {
    // Chú thích: Một chuỗi định danh tên của 'Runner' (logic thực thi) cụ thể
    // sẽ được 'Simulation Engine' sử dụng để chạy entity này.
    // Ví dụ: 'send-message-runner', 'api-call-runner'.
    public runner: string;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Executableable.
     * @param {string} runner - Tên định danh của runner sẽ thực thi entity này.
     */
    constructor(runner: string) {
        // Gán giá trị cho tên của runner.
        this.runner = runner;
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Executableable.
