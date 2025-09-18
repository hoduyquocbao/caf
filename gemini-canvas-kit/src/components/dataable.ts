// Chú thích: File này định nghĩa lớp 'Dataable'.
// 'Dataable' là một component (trait) cực kỳ quan trọng, nó chứa dữ liệu nghiệp vụ
// tùy chỉnh của một entity. Dữ liệu này được cấu trúc và xác thực dựa trên một 'Definition'
// tương ứng trong 'Schema', biến một entity chung chung thành một đối tượng có ngữ nghĩa cụ thể
// trong miền ứng dụng (ví dụ: một 'Action Node' với thuộc tính 'timeout').

// Nhập các thành phần cần thiết.
import { Anyable } from '../core/anyable'; // Nhập 'Anyable' để đánh dấu đây là một component hợp lệ.
import { Json } from '../utilities/json';   // Nhập kiểu 'Json' để định nghĩa cấu trúc cho các thuộc tính.

/**
 * @name Dataable
 * @class
 * @implements {Anyable}
 * @description Một component chứa dữ liệu nghiệp vụ tùy chỉnh của một entity, được định nghĩa bởi schema.
 */
export class Dataable implements Anyable {
    // Chú thích: Thuộc tính 'type' là một chuỗi tham chiếu đến tên của một 'Definition' trong 'Schema'.
    // Nó xác định loại của entity (ví dụ: 'trigger', 'action').
    public type: string;

    // Chú thích: Thuộc tính 'properties' là một từ điển chứa dữ liệu thực tế của entity.
    // Cấu trúc của đối tượng này phải tuân thủ định nghĩa thuộc tính trong 'Definition' tương ứng.
    public properties: { [key: string]: Json };

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Dataable.
     * @param {string} type - Tên loại của entity, phải khớp với một Definition trong Schema.
     * @param {{ [key: string]: Json }} [properties={}] - Dữ liệu thuộc tính ban đầu, mặc định là một đối tượng rỗng.
     */
    constructor(type: string, properties: { [key: string]: Json } = {}) {
        // Gán giá trị cho tên loại.
        this.type = type;
        // Gán giá trị cho đối tượng thuộc tính.
        this.properties = properties;
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Dataable.
