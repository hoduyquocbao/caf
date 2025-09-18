// Chú thích: File này định nghĩa lớp 'Boundable'.
// 'Boundable' là một component (trait) định nghĩa một hộp giới hạn hình chữ nhật
// (bounding box) bao quanh một entity. Hộp giới hạn này rất quan trọng và được
// sử dụng rộng rãi bởi nhiều hệ thống khác nhau, chẳng hạn như:
// - Hệ thống rendering để biết vùng nào cần vẽ lại (dirty rectangle).
// - Hệ thống lựa chọn để kiểm tra xem con trỏ chuột có nằm trên đối tượng hay không.
// - Hệ thống chỉ mục không gian ('spatial index') để thực hiện các truy vấn không gian hiệu quả.

// Nhập 'Anyable' để đánh dấu đây là một component hợp lệ.
import { Anyable } from '../core/anyable';

/**
 * @name Boundable
 * @class
 * @implements {Anyable}
 * @description Một component định nghĩa hộp giới hạn hình chữ nhật bao quanh một entity.
 */
export class Boundable implements Anyable {
    // Chú thích: Thuộc tính chỉ đọc, lưu trữ chiều rộng của hộp giới hạn.
    public readonly width: number;

    // Chú thích: Thuộc tính chỉ đọc, lưu trữ chiều cao của hộp giới hạn.
    public readonly height: number;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Boundable.
     * @param {number} [width=0] - Chiều rộng ban đầu của hộp giới hạn, mặc định là 0.
     * @param {number} [height=0] - Chiều cao ban đầu của hộp giới hạn, mặc định là 0.
     */
    constructor(width: number = 0, height: number = 0) {
        // Gán giá trị cho chiều rộng.
        this.width = width;
        // Gán giá trị cho chiều cao.
        this.height = height;
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Boundable.
