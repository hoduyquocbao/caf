// Chú thích: File này định nghĩa lớp 'State'.
// Lớp 'State' là một nơi tập trung để quản lý trạng thái của các thành phần UI.

// Nhập các thành phần cần thiết.
import { Entity } from '../core/entity';
import { Servicable } from '../services'; // Nhập protocol đã được đổi tên.

/**
 * @name Notification
 * @interface
 * @description Định nghĩa cấu trúc cho một đối tượng thông báo cho người dùng.
 */
export interface Notification {
    id: string;
    message: string;
    level: 'info' | 'warning' | 'error';
    duration?: number;
}

/**
 * @name State
 * @class
 * @implements {Servicable}
 * @description Một lớp quản lý trạng thái của UI.
 */
export class State implements Servicable {
    public tool: string = 'select';
    public selection: Entity[] = [];
    public status: string = 'ready';
    public modal: string | undefined = undefined;
    public notifications: Notification[] = [];
    public cursor: string = 'default';
}
