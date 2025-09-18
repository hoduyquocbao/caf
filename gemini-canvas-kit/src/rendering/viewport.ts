// Chú thích: File này định nghĩa lớp 'Viewport'.
// Lớp 'Viewport' quản lý trạng thái của "camera" ảo của không gian làm việc,
// bao gồm vị trí (pan) và mức phóng to/thu nhỏ (zoom). Nó đóng vai trò trung tâm
// trong việc chuyển đổi tọa độ từ không gian thế giới (world space), nơi các đối tượng tồn tại,
// sang không gian màn hình (screen space), nơi chúng được vẽ.

// Nhập các thành phần cần thiết.
import { Matrix, Vector } from '../utilities'; // Nhập các lớp toán học 'Matrix' và 'Vector'.
import { Service } from '../services/service';   // Nhập 'Service' để đánh dấu đây là một dịch vụ.

/**
 * @name Viewport
 * @class
 * @implements {Service}
 * @description Quản lý trạng thái của camera, bao gồm các phép biến đổi pan và zoom.
 */
export class Viewport implements Service {
    // Chú thích: Một đối tượng 'Matrix' biểu diễn phép biến đổi hình học tổng hợp (affine transform) của viewport.
    // Ma trận này được áp dụng cho tất cả các đối tượng trước khi chúng được vẽ.
    public transform: Matrix;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Viewport.
     */
    constructor() {
        // Khởi tạo viewport với một ma trận đơn vị (identity matrix), tức là không có phép biến đổi nào ban đầu.
        this.transform = new Matrix();
    } // Kết thúc hàm khởi tạo.

    /**
     * @name pan
     * @method
     * @description Thực hiện phép dịch chuyển (pan) camera bằng một vector delta.
     * @param {Vector} delta - Vector biểu diễn độ dịch chuyển theo trục x và y.
     */
    public pan(delta: Vector): void {
        // Áp dụng phép dịch chuyển vào ma trận hiện tại và gán lại.
        // Phép nhân ma trận được thực hiện bên trong phương thức 'translate'.
        this.transform = this.transform.translate(delta.x, delta.y);
    } // Kết thúc phương thức pan.

    /**
     * @name scale
     * @method
     * @description Thực hiện phép co giãn (zoom) camera quanh một điểm gốc.
     * @param {number} factor - Hệ số co giãn. Lớn hơn 1 để phóng to, nhỏ hơn 1 để thu nhỏ.
     * @param {Vector} origin - Điểm gốc (origin) để thực hiện phép co giãn. Tọa độ này thuộc không gian màn hình.
     */
    public scale(factor: number, origin: Vector): void {
        // Áp dụng phép co giãn vào ma trận hiện tại quanh điểm gốc và gán lại.
        this.transform = this.transform.scale(factor, factor, origin.x, origin.y);
    } // Kết thúc phương thức scale.
} // Kết thúc lớp Viewport.
