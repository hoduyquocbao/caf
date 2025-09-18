// Chú thích: File này định nghĩa lớp 'Matrix', một lớp dữ liệu bất biến (immutable)
// để biểu diễn một ma trận biến đổi affine 2D. Ma trận này là công cụ toán học cốt lõi
// để thực hiện các phép biến đổi hình học như di chuyển, xoay, và co giãn.
// Lớp này bao gồm các phương thức để tạo ra các ma trận mới từ các phép biến đổi.

/**
 * @name Matrix
 * @class
 * @description Biểu diễn một ma trận biến đổi affine 2D bất biến và các phép toán liên quan.
 * Ma trận có dạng:
 * | a c e |
 * | b d f |
 * | 0 0 1 |
 */
export class Matrix {
    // Chú thích: Thành phần (1, 1) của ma trận, ảnh hưởng đến co giãn và xoay theo trục x.
    public readonly a: number;
    // Chú thích: Thành phần (2, 1) của ma trận, ảnh hưởng đến nghiêng (skew) và xoay.
    public readonly b: number;
    // Chú thích: Thành phần (1, 2) của ma trận, ảnh hưởng đến nghiêng (skew) và xoay.
    public readonly c: number;
    // Chú thích: Thành phần (2, 2) của ma trận, ảnh hưởng đến co giãn và xoay theo trục y.
    public readonly d: number;
    // Chú thích: Thành phần (1, 3) của ma trận, biểu diễn độ dịch chuyển theo trục x (translation x).
    public readonly e: number;
    // Chú thích: Thành phần (2, 3) của ma trận, biểu diễn độ dịch chuyển theo trục y (translation y).
    public readonly f: number;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Matrix. Mặc định tạo ra một ma trận đơn vị.
     */
    constructor(a: number = 1, b: number = 0, c: number = 0, d: number = 1, e: number = 0, f: number = 0) {
        this.a = a;
        this.b = b;
        this.c = c;
        this.d = d;
        this.e = e;
        this.f = f;
    }

    /**
     * @name multiply
     * @method
     * @description Nhân ma trận hiện tại với một ma trận khác và trả về một ma trận mới.
     * @param {Matrix} other - Ma trận để nhân cùng.
     * @returns {Matrix} - Ma trận kết quả.
     */
    public multiply(other: Matrix): Matrix {
        // Thực hiện phép nhân ma trận (this * other).
        const a = this.a * other.a + this.c * other.b;
        const b = this.b * other.a + this.d * other.b;
        const c = this.a * other.c + this.c * other.d;
        const d = this.b * other.c + this.d * other.d;
        const e = this.a * other.e + this.c * other.f + this.e;
        const f = this.b * other.e + this.d * other.f + this.f;
        // Trả về một thể hiện ma trận mới với các giá trị đã tính toán.
        return new Matrix(a, b, c, d, e, f);
    }

    /**
     * @name translate
     * @method
     * @description Áp dụng một phép dịch chuyển vào ma trận hiện tại.
     * @param {number} x - Độ dịch chuyển theo trục x.
     * @param {number} y - Độ dịch chuyển theo trục y.
     * @returns {Matrix} - Một ma trận mới đã được dịch chuyển.
     */
    public translate(x: number, y: number): Matrix {
        // Tạo một ma trận dịch chuyển.
        const translationMatrix = new Matrix(1, 0, 0, 1, x, y);
        // Nhân ma trận hiện tại với ma trận dịch chuyển.
        return this.multiply(translationMatrix);
    }

    /**
     * @name scale
     * @method
     * @description Áp dụng một phép co giãn vào ma trận hiện tại quanh một điểm gốc.
     * @param {number} sx - Tỷ lệ co giãn theo trục x.
     * @param {number} sy - Tỷ lệ co giãn theo trục y.
     * @param {number} ox - Tọa độ x của điểm gốc co giãn.
     * @param {number} oy - Tọa độ y của điểm gốc co giãn.
     * @returns {Matrix} - Một ma trận mới đã được co giãn.
     */
    public scale(sx: number, sy: number, ox: number, oy: number): Matrix {
        // Để co giãn quanh một điểm gốc, chúng ta thực hiện chuỗi biến đổi:
        // 1. Dịch chuyển để điểm gốc về gốc tọa độ.
        // 2. Co giãn.
        // 3. Dịch chuyển ngược lại.
        const result = this.translate(ox, oy).multiply(new Matrix(sx, 0, 0, sy, 0, 0)).translate(-ox, -oy);
        return result;
    }
}
