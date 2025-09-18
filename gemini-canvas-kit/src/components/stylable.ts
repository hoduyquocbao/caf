// Chú thích: File này định nghĩa lớp 'Stylable'.
// 'Stylable' là một component (trait) chứa các thuộc tính phong cách tùy chỉnh.
// Các thuộc tính này sẽ ghi đè (override) lên phong cách được định nghĩa trong
// component 'Drawable' (tham chiếu đến 'Style' trong 'Asset Manager').
// Điều này cho phép thay đổi hình thức của một entity cụ thể một cách linh động
// mà không cần phải tạo ra một 'Style' mới. Ví dụ: thay đổi màu của một node khi nó được chọn.

// Nhập các thành phần cần thiết.
import { Anyable } from '../core/anyable'; // Nhập 'Anyable' để đánh dấu đây là một component hợp lệ.
import { Color } from '../utilities/color'; // Nhập lớp 'Color' để định nghĩa kiểu cho các thuộc tính màu.

/**
 * @name Stylable
 * @class
 * @implements {Anyable}
 * @description Một component chứa các thuộc tính phong cách tùy chỉnh để ghi đè lên style mặc định.
 */
export class Stylable implements Anyable {
    // Chú thích: Thuộc tính tùy chọn, xác định màu nền của entity.
    // Nếu được định nghĩa, nó sẽ ghi đè lên thuộc tính 'fill' của 'Style' được áp dụng.
    public fill?: Color;

    // Chú thích: Thuộc tính tùy chọn, xác định màu đường viền của entity.
    // Nếu được định nghĩa, nó sẽ ghi đè lên thuộc tính 'stroke' của 'Style' được áp dụng.
    public stroke?: Color;

    // Chú thích: Thuộc tính tùy chọn, xác định độ dày của đường viền.
    // Nếu được định nghĩa, nó sẽ ghi đè lên thuộc tính 'weight' của 'Style' được áp dụng.
    public weight?: number;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Stylable.
     * @param {Color} [fill] - Màu nền tùy chỉnh (tùy chọn).
     * @param {Color} [stroke] - Màu đường viền tùy chỉnh (tùy chọn).
     * @param {number} [weight] - Độ dày đường viền tùy chỉnh (tùy chọn).
     */
    constructor(fill?: Color, stroke?: Color, weight?: number) {
        // Gán giá trị cho màu nền tùy chỉnh.
        this.fill = fill;
        // Gán giá trị cho màu đường viền tùy chỉnh.
        this.stroke = stroke;
        // Gán giá trị cho độ dày đường viền tùy chỉnh.
        this.weight = weight;
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Stylable.
