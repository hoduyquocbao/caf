// Chú thích: File này định nghĩa lớp 'Definition'.
// 'Definition' là một lớp dữ liệu (data class) dùng để định nghĩa một loại đối tượng
// (ví dụ: một loại node hoặc một loại edge) trong một schema. Nó xác định 'type'
// (một tên định danh duy nhất) và cấu trúc dữ liệu ('properties') mà các đối tượng
// thuộc loại này phải tuân theo.

// Nhập kiểu 'Json' từ module utilities để định nghĩa cấu trúc của các thuộc tính.
import { Json } from '../utilities/json';

/**
 * @name Definition
 * @class
 * @description Định nghĩa một loại đối tượng trong schema, bao gồm tên loại và cấu trúc thuộc tính mong đợi.
 */
export class Definition {
    // Chú thích: Thuộc tính chỉ đọc, là tên định danh duy nhất cho loại đối tượng này (ví dụ: 'trigger', 'action', 'condition').
    public readonly type: string;

    // Chú thích: Thuộc tính chỉ đọc, là một từ điển định nghĩa các thuộc tính dữ liệu tùy chỉnh và kiểu của chúng
    // mà các đối tượng thuộc loại này có thể có. Việc sử dụng 'Json' ở đây cho phép định nghĩa các cấu trúc phức tạp.
    // Ví dụ: { "name": "string", "timeout": "number" }
    public readonly properties: { [key: string]: Json };

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Definition.
     * @param {string} type - Tên định danh của loại đối tượng.
     * @param {{ [key: string]: Json }} properties - Một đối tượng mô tả cấu trúc thuộc tính.
     */
    constructor(type: string, properties: { [key: string]: Json }) {
        // Gán giá trị cho tên loại.
        this.type = type;
        // Gán giá trị cho cấu trúc thuộc tính.
        this.properties = properties;
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Definition.
