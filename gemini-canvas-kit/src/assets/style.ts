// Chú thích: File này định nghĩa lớp 'Style', một lớp dữ liệu (data class)
// để đóng gói một tập hợp các thuộc tính hình ảnh có thể tái sử dụng.
// Các style này tạo thành một phần của một "theme" và cho phép áp dụng
// một giao diện nhất quán cho các đối tượng đồ họa trong ứng dụng,
// giúp việc thay đổi giao diện trở nên dễ dàng và tập trung.

// Nhập lớp 'Color' từ module utilities để sử dụng làm kiểu dữ liệu cho thuộc tính màu sắc.
import { Color } from '../utilities/color';

/**
 * @name Style
 * @class
 * @description Một lớp dữ liệu bất biến định nghĩa một tập hợp các thuộc tính hình ảnh có thể tái sử dụng.
 */
export class Style {
    // Chú thích: Thuộc tính chỉ đọc, là định danh chuỗi duy nhất cho style này (ví dụ: 'node:default', 'edge:highlighted').
    public readonly id: string;

    // Chú thích: Thuộc tính chỉ đọc, xác định màu nền mặc định cho các đối tượng sử dụng style này.
    public readonly fill: Color;

    // Chú thích: Thuộc tính chỉ đọc, xác định màu đường viền mặc định cho các đối tượng sử dụng style này.
    public readonly stroke: Color;

    // Chú thích: Thuộc tính chỉ đọc, xác định độ dày đường viền mặc định, tính bằng pixel.
    public readonly weight: number;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Style.
     * @param {string} id - ID của style.
     * @param {Color} fill - Màu nền.
     * @param {Color} stroke - Màu đường viền.
     * @param {number} weight - Độ dày đường viền.
     */
    constructor(id: string, fill: Color, stroke: Color, weight: number) {
        // Gán giá trị cho ID.
        this.id = id;
        // Gán giá trị cho màu nền.
        this.fill = fill;
        // Gán giá trị cho màu đường viền.
        this.stroke = stroke;
        // Gán giá trị cho độ dày đường viền.
        this.weight = weight;
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Style.
