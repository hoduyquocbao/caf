// Chú thích: File này định nghĩa lớp 'Snapshot'.
// 'Snapshot' là một lớp dữ liệu (data class) chứa toàn bộ trạng thái có thể
// lưu lại của không gian làm việc (workspace) tại một thời điểm cụ thể.
// Nó đóng gói dữ liệu của các thành phần chính như context (các entity và component),
// viewport (vị trí, zoom), và schema (các quy tắc) thành một đối tượng duy nhất,
// giúp cho việc truyền dữ liệu đến các 'Adapter' lưu trữ trở nên đơn giản và nhất quán.

// Nhập kiểu 'Json' từ module utilities để định nghĩa kiểu cho dữ liệu được serialization.
import { Json } from '../utilities';

/**
 * @name Snapshot
 * @class
 * @description Một lớp dữ liệu chứa toàn bộ trạng thái có thể lưu lại của workspace dưới dạng JSON.
 */
export class Snapshot {
    // Chú thích: Thuộc tính chỉ đọc, chứa dữ liệu của 'Context' sau khi đã được serialization.
    public readonly context: Json;

    // Chú thích: Thuộc tính chỉ đọc, chứa dữ liệu về trạng thái của 'Viewport' (ví dụ: ma trận biến đổi).
    public readonly viewport: Json;

    // Chú thích: Thuộc tính chỉ đọc, chứa dữ liệu về 'Schema' đang được sử dụng.
    public readonly schema: Json;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Snapshot.
     * @param {Json} context - Dữ liệu đã được serialization của Context.
     * @param {Json} viewport - Dữ liệu đã được serialization của Viewport.
     * @param {Json} schema - Dữ liệu đã được serialization của Schema.
     */
    constructor(context: Json, viewport: Json, schema: Json) {
        // Gán giá trị cho dữ liệu context.
        this.context = context;
        // Gán giá trị cho dữ liệu viewport.
        this.viewport = viewport;
        // Gán giá trị cho dữ liệu schema.
        this.schema = schema;
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Snapshot.
