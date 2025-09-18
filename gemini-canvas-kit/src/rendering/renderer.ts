// Chú thích: File này định nghĩa Giao thức (Protocol) 'Renderer'.
// 'Renderer' cung cấp một API trừu tượng, chuẩn hóa cho việc vẽ các đối tượng đồ họa.
// Bằng cách lập trình dựa trên giao thức này thay vì một công nghệ đồ họa cụ thể (ví dụ: Canvas, WebGL, SVG),
// toàn bộ ứng dụng trở nên độc lập với cơ chế rendering. Điều này cho phép thay thế
// engine đồ họa trong tương lai mà không cần thay đổi logic ở các hệ thống cấp cao.

// Nhập các thành phần cần thiết.
import { Matrix } from '../utilities/matrix'; // Nhập 'Matrix' để áp dụng các phép biến đổi.
import { Style } from '../assets/style';     // Nhập 'Style' để áp dụng các thuộc tính hình ảnh.
import { Service } from '../services';       // Nhập 'Service' để renderer có thể được quản lý.

/**
 * @name Renderer
 * @interface
 * @extends {Service}
 * @description Một giao thức định nghĩa API chuẩn cho việc vẽ. Bất kỳ engine đồ họa nào
 * muốn được sử dụng đều phải triển khai giao thức này. Nó cũng là một 'Service'.
 */
export interface Renderer extends Service {
    /**
     * @name clear
     * @method
     * @description Xóa sạch toàn bộ bề mặt vẽ, thường được gọi vào đầu mỗi khung hình (frame).
     */
    clear(): void;

    /**
     * @name path
     * @method
     * @description Vẽ một đường dẫn (path) phức tạp, ví dụ như các đường cong Bezier.
     * @param {any} data - Dữ liệu của đường dẫn (ví dụ: một đối tượng Path2D hoặc chuỗi SVG path data).
     * @param {Matrix} transform - Ma trận biến đổi để áp dụng cho đường dẫn trước khi vẽ.
     * @param {Style} style - Phong cách (màu sắc, độ dày) để vẽ đường dẫn.
     */
    path(data: any, transform: Matrix, style: Style): void;

    /**
     * @name shape
     * @method
     * @description Vẽ một hình dạng hình học cơ bản.
     * @param {any} data - Dữ liệu của hình dạng (ví dụ: { type: 'rect', w: 100, h: 50 }).
     * @param {Matrix} transform - Ma trận biến đổi để áp dụng cho hình dạng trước khi vẽ.
     * @param {Style} style - Phong cách để vẽ hình dạng.
     */
    shape(data: any, transform: Matrix, style: Style): void;

    /**
     * @name text
     * @method
     * @description Vẽ văn bản lên bề mặt.
     * @param {any} data - Dữ liệu văn bản (nội dung, font, kích thước).
     * @param {Matrix} transform - Ma trận biến đổi để áp dụng cho văn bản trước khi vẽ.
     * @param {Style} style - Phong cách để vẽ văn bản (chủ yếu là màu sắc).
     */
    text(data: any, transform: Matrix, style: Style): void;

    /**
     * @name image
     * @method
     * @description Vẽ một hình ảnh lên bề mặt.
     * @param {any} data - Dữ liệu hình ảnh (ví dụ: một đối tượng HTMLImageElement).
     * @param {Matrix} transform - Ma trận biến đổi để áp dụng cho hình ảnh trước khi vẽ.
     */
    image(data: any, transform: Matrix): void;
}
