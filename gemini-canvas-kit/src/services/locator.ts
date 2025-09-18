// Chú thích: File này định nghĩa lớp 'Locator', triển khai mẫu thiết kế Service Locator.
// 'Locator' hoạt động như một registry trung tâm, nơi các đối tượng dịch vụ quan trọng,
// thường là các singleton (ví dụ: 'Context', 'Renderer'), được đăng ký và có thể được
// truy xuất từ bất kỳ đâu trong ứng dụng.
// Mẫu này giúp giảm sự phụ thuộc trực tiếp (coupling) giữa các module và làm cho việc thay thế
// hoặc giả lập (mocking) các dịch vụ để kiểm thử trở nên dễ dàng hơn.

// Nhập giao thức Service để sử dụng làm ràng buộc kiểu generic.
import { Service } from './service';

// Chú thích: Định nghĩa một bí danh kiểu cho hàm khởi tạo của một lớp kế thừa từ Service.
// Điều này giúp mã nguồn rõ ràng hơn khi cần tham chiếu đến "kiểu" của một dịch vụ.
type ServiceConstructor<T extends Service> = new (...args: any[]) => T;

/**
 * @name Locator
 * @class
 * @description Một lớp triển khai mẫu thiết kế Service Locator để quản lý các dịch vụ toàn cục.
 */
export class Locator {
    // Chú thích: Một thuộc tính chỉ đọc (readonly) và private, là một cấu trúc Map.
    // Nó ánh xạ từ hàm khởi tạo (lớp) của dịch vụ tới thể hiện (instance) duy nhất của dịch vụ đó.
    // Dùng 'Function' làm key là một cách phổ biến trong TS để lưu trữ theo lớp.
    private readonly _services: Map<Function, Service> = new Map();

    /**
     * @name register
     * @method
     * @description Đăng ký một thể hiện của dịch vụ vào locator.
     * Kiểu (hàm khởi tạo) của thể hiện sẽ được sử dụng làm key để truy xuất sau này.
     * Nếu một dịch vụ cùng loại đã được đăng ký, nó sẽ bị ghi đè một cách thầm lặng.
     * @param {Service} instance - Thể hiện của dịch vụ cần đăng ký.
     */
    public register(instance: Service): void {
        // Lấy hàm khởi tạo (lớp) của thể hiện dịch vụ để dùng làm key.
        const constructor = instance.constructor;
        // Đăng ký thể hiện vào Map với key là chính lớp của nó.
        this._services.set(constructor, instance);
    } // Kết thúc phương thức register.

    /**
     * @name resolve
     * @method
     * @template T - Một kiểu bất kỳ kế thừa từ 'Service', cho phép TypeScript suy luận kiểu trả về.
     * @description Truy xuất một dịch vụ đã được đăng ký dựa trên kiểu (lớp) của nó.
     * @param {ServiceConstructor<T>} kind - Lớp (hàm khởi tạo) của dịch vụ cần truy xuất.
     * @returns {T | undefined} - Trả về thể hiện của dịch vụ nếu tìm thấy (đã được ép kiểu an toàn), ngược lại trả về 'undefined'.
     */
    public resolve<T extends Service>(kind: ServiceConstructor<T>): T | undefined {
        // Lấy dịch vụ từ Map dựa trên lớp (hàm khởi tạo) được cung cấp.
        const instance = this._services.get(kind);
        // Trả về thể hiện đã được ép kiểu về đúng kiểu generic T, hoặc undefined nếu không tìm thấy.
        return instance as T | undefined;
    } // Kết thúc phương thức resolve.
} // Kết thúc lớp Locator.
