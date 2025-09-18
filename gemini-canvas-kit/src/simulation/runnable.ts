// Chú thích: File này định nghĩa Giao thức (Protocol) 'Runnable'.
// 'Runnable' là một đơn vị logic có thể thực thi. Tên 'Runnable' tuân thủ
// quy tắc hậu tố '-able' cho các protocol.

// Nhập các thành phần cần thiết.
import { Context, Entity } from '../core';
import { Status } from './status';

/**
 * @name Runnable
 * @interface
 * @description Một giao thức định nghĩa giao diện cho một đơn vị logic có thể thực thi.
 */
export interface Runnable {
    /**
     * @name execute
     * @method
     * @description Thực thi logic của một 'entity' cụ thể.
     * @param {Context} context - Context của ứng dụng.
     * @param {Entity} entity - ID của entity cần thực thi.
     * @returns {Status} - Trạng thái kết quả của việc thực thi.
     */
    execute(context: Context, entity: Entity): Status;
}
