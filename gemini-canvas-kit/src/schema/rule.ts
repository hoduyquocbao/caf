// Chú thích: File này định nghĩa lớp 'Rule' và enum 'Cardinality'.
// Một 'Rule' được dùng để định nghĩa một quy tắc kết nối hợp lệ giữa hai loại đối tượng
// (một 'source' và một 'target') trong một schema. Nó cũng bao gồm 'cardinality'
// để xác định các ràng buộc về số lượng kết nối được phép, giúp đảm bảo tính logic
// và ngữ nghĩa của sơ đồ.

/**
 * @name Cardinality
 * @enum
 * @description Định nghĩa các loại bản số (số lượng) cho các quy tắc kết nối.
 * Điều này cho phép schema thực thi các ràng buộc như "một node trigger chỉ có thể có một kết nối ra".
 */
export enum Cardinality {
    // Chú thích: Biểu thị một quan hệ một-một.
    OneToOne = 'one-to-one',
    // Chú thích: Biểu thị một quan hệ một-nhiều.
    OneToMany = 'one-to-many',
    // Chú thích: Biểu thị một quan hệ nhiều-một.
    ManyToOne = 'many-to-one',
    // Chú thích: Biểu thị một quan hệ nhiều-nhiều.
    ManyToMany = 'many-to-many',
}

/**
 * @name Rule
 * @class
 * @description Một lớp dữ liệu bất biến định nghĩa một quy tắc kết nối giữa các loại đối tượng.
 */
export class Rule {
    // Chú thích: Thuộc tính chỉ đọc, xác định 'type' của node nguồn (bắt đầu) của kết nối.
    public readonly source: string;

    // Chú thích: Thuộc tính chỉ đọc, xác định 'type' của node đích (kết thúc) của kết nối.
    public readonly target: string;

    // Chú thích: Thuộc tính chỉ đọc, xác định quy tắc về số lượng kết nối được phép giữa source và target.
    public readonly cardinality: Cardinality;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Rule.
     * @param {string} source - 'type' của node nguồn.
     * @param {string} target - 'type' của node đích.
     * @param {Cardinality} cardinality - Bản số của quy tắc.
     */
    constructor(source: string, target: string, cardinality: Cardinality) {
        // Gán giá trị cho loại node nguồn.
        this.source = source;
        // Gán giá trị cho loại node đích.
        this.target = target;
        // Gán giá trị cho bản số.
        this.cardinality = cardinality;
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Rule.
