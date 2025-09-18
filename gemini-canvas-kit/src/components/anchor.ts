// Chú thích: File này định nghĩa lớp 'Anchor' và enum 'Kind' cho loại của anchor.
// 'Anchor' không phải là một component được gắn trực tiếp vào entity thông qua Context,
// mà là một cấu trúc dữ liệu thuần túy, được sử dụng bên trong component 'Connectable'
// để định nghĩa một điểm kết nối (một "cổng" input/output) trên một entity.

/**
 * @name Kind
 * @enum
 * @description Định nghĩa loại của một điểm neo, qua đó xác định hướng của các kết nối có thể được tạo ra từ điểm neo này.
 */
export enum Kind {
    // Chú thích: Điểm neo chỉ có thể nhận kết nối đến (đầu vào).
    Input = 'input',
    // Chú thích: Điểm neo chỉ có thể bắt đầu kết nối đi (đầu ra).
    Output = 'output',
    // Chú thích: Điểm neo có thể vừa nhận kết nối đến, vừa bắt đầu kết nối đi (hai chiều).
    Bidirectional = 'bidirectional',
}

/**
 * @name Anchor
 * @class
 * @description Một lớp dữ liệu bất biến định nghĩa một điểm kết nối (neo) trên một entity.
 */
export class Anchor {
    // Chú thích: Thuộc tính chỉ đọc, là một định danh chuỗi duy nhất cho điểm neo này trong phạm vi của một entity.
    public readonly id: string;

    // Chú thích: Thuộc tính chỉ đọc, là tọa độ x tương đối của điểm neo so với gốc (0,0) của entity chứa nó.
    public readonly x: number;

    // Chú thích: Thuộc tính chỉ đọc, là tọa độ y tương đối của điểm neo so với gốc (0,0) của entity chứa nó.
    public readonly y: number;

    // Chú thích: Thuộc tính chỉ đọc, xác định loại của điểm neo, sử dụng enum 'Kind'.
    public readonly type: Kind;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Anchor.
     * @param {string} id - ID của điểm neo.
     * @param {number} x - Tọa độ x tương đối.
     * @param {number} y - Tọa độ y tương đối.
     * @param {Kind} type - Loại của điểm neo.
     */
    constructor(id: string, x: number, y: number, type: Kind) {
        // Gán giá trị cho ID.
        this.id = id;
        // Gán giá trị cho tọa độ x.
        this.x = x;
        // Gán giá trị cho tọa độ y.
        this.y = y;
        // Gán giá trị cho loại.
        this.type = type;
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Anchor.
