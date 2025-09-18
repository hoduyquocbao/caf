// Chú thích: File này định nghĩa lớp 'Configuration'.
// Lớp này là nơi tập trung để quản lý tất cả các thiết lập của ứng dụng.

// Nhập các thành phần cần thiết từ các module khác.
import { Servicable } from '../services'; // Nhập protocol đã được đổi tên.
import { Color } from '../utilities/color';

// Định nghĩa một interface cho các thiết lập của lưới (grid).
interface GridConfiguration {
    size: number;
    visible: boolean;
    color: Color;
}

// Định nghĩa một interface cho các thiết lập liên quan đến hiệu năng.
interface PerformanceConfiguration {
    throttle: number;
    culling: boolean;
}

// Định nghĩa một interface cho các giá trị mặc định của hệ thống.
interface DefaultsConfiguration {
    font: string;
    style: string;
}

/**
 * @name Configuration
 * @class
 * @implements {Servicable}
 * @description Một lớp chứa tất cả các tham số có thể cấu hình của ứng dụng.
 */
export class Configuration implements Servicable {
    public readonly grid: GridConfiguration;
    public readonly performance: PerformanceConfiguration;
    public readonly defaults: DefaultsConfiguration;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Configuration.
     */
    constructor() {
        this.grid = {
            size: 20,
            visible: true,
            color: new Color(224, 224, 224, 0.5),
        };

        this.performance = {
            throttle: 16,
            culling: true,
        };

        this.defaults = {
            font: 'default_font_id',
            style: 'default_style_id',
        };
    }
}
