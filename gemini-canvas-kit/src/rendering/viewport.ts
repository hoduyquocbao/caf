// Chú thích: File này định nghĩa lớp 'Viewport'.
// Lớp 'Viewport' quản lý trạng thái của "camera" ảo của không gian làm việc.

// Nhập các thành phần cần thiết.
import { Matrix, Vector } from '../utilities';
import { Servicable } from '../services'; // Nhập protocol đã được đổi tên.

/**
 * @name Viewport
 * @class
 * @implements {Servicable}
 * @description Quản lý trạng thái của camera, bao gồm các phép biến đổi pan và zoom.
 */
export class Viewport implements Servicable {
    public transform: Matrix;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Viewport.
     */
    constructor() {
        this.transform = new Matrix();
    }

    /**
     * @name pan
     * @method
     * @description Thực hiện phép dịch chuyển (pan) camera.
     * @param {Vector} delta - Vector biểu diễn độ dịch chuyển.
     */
    public pan(delta: Vector): void {
        this.transform = this.transform.translate(delta.x, delta.y);
    }

    /**
     * @name scale
     * @method
     * @description Thực hiện phép co giãn (zoom) camera quanh một điểm gốc.
     * @param {number} factor - Hệ số co giãn.
     * @param {Vector} origin - Điểm gốc để thực hiện phép co giãn.
     */
    public scale(factor: number, origin: Vector): void {
        this.transform = this.transform.scale(factor, factor, origin.x, origin.y);
    }
}
