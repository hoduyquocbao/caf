// Chú thích: File này định nghĩa lớp 'Manager' cho module 'assets'.
// Lớp này chịu trách nhiệm tải, đăng ký, và cung cấp quyền truy cập
// vào tất cả các tài sản (assets) của ứng dụng, chẳng hạn như styles, fonts, images.
// Nó hoạt động như một kho lưu trữ trung tâm cho các tài nguyên có thể tái sử dụng,
// giúp quản lý bộ nhớ và đảm bảo tính nhất quán.
// Lớp này cũng triển khai 'Service' để được quản lý bởi 'Locator'.

// Nhập các thành phần cần thiết.
import { Service } from '../services/service'; // Nhập 'Service' để đánh dấu đây là một dịch vụ.
import { Style } from './style';             // Nhập lớp 'Style' để quản lý.

/**
 * @name Manager
 * @class
 * @implements {Service}
 * @description Lớp quản lý tài sản, chịu trách nhiệm đăng ký và truy xuất các style.
 * Trong tương lai, nó có thể được mở rộng để quản lý fonts, images, và các tài nguyên khác.
 */
export class Manager implements Service {
    // Chú thích: Một thuộc tính private và chỉ đọc, là một cấu trúc Map.
    // Nó ánh xạ từ 'id' (chuỗi) của style tới đối tượng 'Style' tương ứng.
    // 'readonly' đảm bảo rằng bản thân Map không thể bị gán lại từ bên ngoài.
    private readonly _styles: Map<string, Style> = new Map();

    /**
     * @name register
     * @method
     * @description Đăng ký một đối tượng 'Style' mới với manager.
     * Nếu một style với cùng 'id' đã tồn tại, nó sẽ được ghi đè một cách thầm lặng.
     * @param {Style} style - Đối tượng style cần đăng ký.
     */
    public register(style: Style): void {
        // Sử dụng phương thức set của Map để thêm hoặc cập nhật style với key là id của nó.
        this._styles.set(style.id, style);
    } // Kết thúc phương thức register.

    /**
     * @name fetch
     * @method
     * @description Truy xuất một đối tượng 'Style' đã được đăng ký dựa trên 'id' của nó.
     * @param {string} id - ID của style cần truy xuất.
     * @returns {Style | undefined} - Trả về đối tượng Style nếu tìm thấy, ngược lại trả về undefined.
     */
    public fetch(id: string): Style | undefined {
        // Sử dụng phương thức get của Map để tìm style theo id.
        return this._styles.get(id);
    } // Kết thúc phương thức fetch.
} // Kết thúc lớp Manager.
