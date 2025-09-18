// Chú thích: File này định nghĩa Giao thức (Protocol) 'Renderer' và các cấu trúc dữ liệu liên quan.
// 'Renderer' cung cấp một API trừu tượng, chuẩn hóa và an toàn về kiểu cho việc vẽ.
// Việc định nghĩa các cấu trúc dữ liệu cụ thể (ShapeData, PathData, ...) thay vì dùng 'any'
// giúp ngăn ngừa lỗi và làm cho mã nguồn ở các system gọi đến renderer trở nên rõ ràng hơn.

// Nhập các thành phần cần thiết.
import { Matrix } from '../utilities/matrix'; // Nhập 'Matrix' để áp dụng các phép biến đổi.
import { Style } from '../assets/style';     // Nhập 'Style' để áp dụng các thuộc tính hình ảnh.
import { Service } from '../services';       // Nhập 'Service' để renderer có thể được quản lý.

// Chú thích: Định nghĩa các cấu trúc dữ liệu cụ thể cho các lệnh vẽ.

/** @description Dữ liệu để vẽ một hình chữ nhật. */
export interface ShapeRectangle {
    // Thuộc tính để phân biệt các loại hình dạng.
    type: 'rectangle';
    // Chiều rộng của hình chữ nhật.
    width: number;
    // Chiều cao của hình chữ nhật.
    height: number;
}

/** @description Dữ liệu để vẽ một hình tròn. */
export interface ShapeCircle {
    // Thuộc tính để phân biệt các loại hình dạng.
    type: 'circle';
    // Bán kính của hình tròn.
    radius: number;
}

// Chú thích: Một kiểu hợp nhất (union type) đại diện cho tất cả các loại hình dạng được hỗ trợ.
export type ShapeData = ShapeRectangle | ShapeCircle;

// Chú thích: Dữ liệu cho một đường dẫn phức tạp, thường là một chuỗi SVG path data.
export type PathData = string;

// Chú thích: Dữ liệu để vẽ văn bản.
export type TextData = {
    // Nội dung văn bản cần vẽ.
    content: string;
    // Tên font chữ (tùy chọn).
    font?: string;
    // Kích thước chữ (tùy chọn).
    size?: number;
};

// Chú thích: Dữ liệu để vẽ một hình ảnh, thường là một tham chiếu đến phần tử ảnh trong DOM.
export type ImageData = HTMLImageElement;


/**
 * @name Renderer
 * @interface
 * @extends {Service}
 * @description Một giao thức định nghĩa API chuẩn và an toàn về kiểu cho việc vẽ.
 */
export interface Renderer extends Service {
    /** @inheritdoc */
    clear(): void;
    /** @inheritdoc */
    path(data: PathData, transform: Matrix, style: Style): void;
    /** @inheritdoc */
    shape(data: ShapeData, transform: Matrix, style: Style): void;
    /** @inheritdoc */
    text(data: TextData, transform: Matrix, style: Style): void;
    /** @inheritdoc */
    image(data: ImageData, transform: Matrix): void;
}
