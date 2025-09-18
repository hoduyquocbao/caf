// Chú thích: File này định nghĩa lớp 'Configuration'.
// Lớp này đóng vai trò là một nơi tập trung để quản lý tất cả các thiết lập và tham số có thể cấu hình của ứng dụng.
// Việc tập trung cấu hình giúp tách biệt các giá trị không đổi khỏi logic nghiệp vụ,
// làm cho ứng dụng dễ dàng tùy chỉnh, bảo trì và thích ứng với các môi trường khác nhau.
// Lớp này cũng triển khai 'Service' để có thể được đưa vào 'Locator'.

// Nhập các thành phần cần thiết từ các module khác.
import { Service } from '../services/service'; // Nhập 'Service' để đánh dấu đây là một dịch vụ.
import { Color } from '../utilities/color';   // Nhập 'Color' để sử dụng làm kiểu dữ liệu cho các cấu hình màu sắc.

// Chú thích: Định nghĩa một interface cho các thiết lập của lưới (grid) để đảm bảo kiểu dữ liệu mạnh.
interface GridConfiguration {
    // Kích thước của mỗi ô trong lưới, tính bằng pixel.
    size: number;
    // Cờ boolean xác định lưới có được hiển thị hay không.
    visible: boolean;
    // Màu sắc của các đường lưới.
    color: Color;
}

// Chú thích: Định nghĩa một interface cho các thiết lập liên quan đến hiệu năng.
interface PerformanceConfiguration {
    // Thời gian chờ tối thiểu giữa các lần cập nhật (render), tính bằng mili giây. Ví dụ: 16ms ~ 60 FPS.
    throttle: number;
    // Cờ boolean xác định có bật tính năng culling (chỉ vẽ các đối tượng trong tầm nhìn) hay không.
    culling: boolean;
}

// Chú thích: Định nghĩa một interface cho các giá trị mặc định của hệ thống.
interface DefaultsConfiguration {
    // ID của font chữ mặc định sẽ được sử dụng.
    font: string;
    // ID của style (phong cách) mặc định sẽ được áp dụng cho các đối tượng mới.
    style: string;
}

/**
 * @name Configuration
 * @class
 * @implements {Service}
 * @description Một lớp chứa tất cả các tham số có thể cấu hình của ứng dụng.
 * Nó được khởi tạo với các giá trị mặc định, có thể được ghi đè sau này.
 */
export class Configuration implements Service {
    // Chú thích: Thuộc tính chỉ đọc chứa các thiết lập liên quan đến lưới.
    public readonly grid: GridConfiguration;

    // Chú thích: Thuộc tính chỉ đọc chứa các thiết lập liên quan đến hiệu năng.
    public readonly performance: PerformanceConfiguration;

    // Chú thích: Thuộc tính chỉ đọc chứa các giá trị mặc định.
    public readonly defaults: DefaultsConfiguration;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Configuration.
     * Nó thiết lập các giá trị mặc định cho tất cả các tham số cấu hình.
     */
    constructor() {
        // Khởi tạo cấu hình cho lưới.
        this.grid = {
            size: 20, // Kích thước ô lưới là 20px.
            visible: true, // Lưới được hiển thị mặc định.
            color: new Color(224, 224, 224, 0.5), // Màu xám nhạt, hơi trong suốt.
        };

        // Khởi tạo cấu hình cho hiệu năng.
        this.performance = {
            throttle: 16, // Tương đương với khoảng 60 khung hình mỗi giây.
            culling: true, // Bật culling mặc định.
        };

        // Khởi tạo các giá trị mặc định.
        this.defaults = {
            font: 'default_font_id', // ID tham chiếu đến font mặc định.
            style: 'default_style_id', // ID tham chiếu đến style mặc định.
        };
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Configuration.
