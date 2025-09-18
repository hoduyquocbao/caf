// Chú thích: File này định nghĩa Giao thức (Protocol) 'Runner'.
// 'Runner' là một đơn vị logic thực thi. Mỗi loại node có thể thực thi trong workflow
// (ví dụ: một node 'gửi tin nhắn', một node 'gọi API', một node 'điều kiện if/else')
// sẽ có một lớp 'Runner' tương ứng triển khai giao thức này. 'Simulation Engine'
// sẽ tìm và gọi phương thức 'execute' của 'Runner' phù hợp cho mỗi node cần thực thi.

// Nhập các thành phần cần thiết.
import { Context, Entity } from '../core'; // Nhập 'Context' và 'Entity'.
import { Status } from './status';         // Nhập 'Status' enum để sử dụng làm kiểu trả về.

/**
 * @name Runner
 * @interface
 * @description Một giao thức định nghĩa giao diện cho một đơn vị logic thực thi.
 * Các lớp triển khai giao thức này sẽ chứa logic nghiệp vụ cụ thể cho một loại node.
 */
export interface Runner {
    /**
     * @name execute
     * @method
     * @description Thực thi logic của một 'entity' cụ thể. Phương thức này sẽ đọc dữ liệu
     * từ 'Valuable.inputs', thực hiện hành động, ghi kết quả vào 'Valuable.outputs',
     * và trả về một 'Status' để báo cáo kết quả.
     * @param {Context} context - Context của ứng dụng, cung cấp quyền truy cập vào tất cả các component.
     * @param {Entity} entity - ID của entity (node) cần thực thi.
     * @returns {Status} - Trạng thái kết quả của việc thực thi (SUCCESS, FAILURE, PENDING).
     */
    execute(context: Context, entity: Entity): Status;
}
