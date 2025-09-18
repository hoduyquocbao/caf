// Chú thích: File này định nghĩa lớp 'Mutate'.
// 'Mutate' là một command cụ thể, được thiết kế để xử lý một hành động rất phổ biến:
// thay đổi một thuộc tính trong component 'Dataable' của một entity.
// Nó lưu trữ một cách tường minh giá trị của thuộc tính trước và sau khi thay đổi,
// giúp cho việc áp dụng và hoàn tác trở nên đơn giản và đáng tin cậy.

// Nhập các thành phần cần thiết.
import { Context, Entity } from '../core';     // Nhập 'Context' và 'Entity'.
import { Dataable } from '../components';      // Nhập component 'Dataable' để thao tác.
import { Json } from '../utilities';           // Nhập kiểu 'Json' cho các giá trị thuộc tính.
import { Command } from './command';           // Nhập giao thức 'Command' để triển khai.

/**
 * @name Mutate
 * @class
 * @implements {Command}
 * @description Một command cụ thể để thay đổi một thuộc tính trong 'Dataable.properties' của một entity.
 */
export class Mutate implements Command {
    // Chú thích: Thuộc tính private và chỉ đọc, lưu ID của entity bị thay đổi.
    private readonly _entity: Entity;
    // Chú thích: Thuộc tính private và chỉ đọc, lưu tên của thuộc tính trong 'Dataable.properties' bị thay đổi.
    private readonly _property: string;
    // Chú thích: Thuộc tính private và chỉ đọc, lưu giá trị của thuộc tính TRƯỚC KHI thay đổi.
    private readonly _before: Json;
    // Chú thích: Thuộc tính private và chỉ đọc, lưu giá trị của thuộc tính SAU KHI thay đổi.
    private readonly _after: Json;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Mutate.
     * @param {Entity} entity - ID của entity.
     * @param {string} property - Tên của thuộc tính.
     * @param {Json} before - Giá trị trước khi thay đổi.
     * @param {Json} after - Giá trị sau khi thay đổi.
     */
    constructor(entity: Entity, property: string, before: Json, after: Json) {
        this._entity = entity;
        this._property = property;
        this._before = before;
        this._after = after;
    }

    /**
     * @name apply
     * @method
     * @description Áp dụng sự thay đổi, đặt thuộc tính về giá trị '_after'.
     * @param {Context} context - Context của ứng dụng.
     */
    public apply(context: Context): void {
        // Lấy component 'Dataable' từ entity.
        const dataable = context.get(this._entity, Dataable);
        // Nếu component tồn tại,
        if (dataable) {
            // thì cập nhật thuộc tính với giá trị mới.
            dataable.properties[this._property] = this._after;
        }
    } // Kết thúc phương thức apply.

    /**
     * @name revert
     * @method
     * @description Hoàn tác sự thay đổi, đặt thuộc tính trở lại giá trị '_before'.
     * @param {Context} context - Context của ứng dụng.
     */
    public revert(context: Context): void {
        // Lấy component 'Dataable' từ entity.
        const dataable = context.get(this._entity, Dataable);
        // Nếu component tồn tại,
        if (dataable) {
            // thì khôi phục thuộc tính về giá trị cũ.
            dataable.properties[this._property] = this._before;
        }
    } // Kết thúc phương thức revert.
} // Kết thúc lớp Mutate.
