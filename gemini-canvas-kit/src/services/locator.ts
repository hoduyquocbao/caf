// Chú thích: File này định nghĩa lớp 'Locator', triển khai mẫu thiết kế Service Locator.
// 'Locator' hoạt động như một registry trung tâm, nơi các đối tượng dịch vụ quan trọng,
// thường là các singleton, được đăng ký và có thể được truy xuất từ bất kỳ đâu trong ứng dụng.
// Mẫu này giúp giảm sự phụ thuộc trực tiếp (coupling) giữa các module.

// Nhập giao thức Service để sử dụng làm ràng buộc kiểu generic.
import { Service } from './service';

// Chú thích: Định nghĩa một bí danh kiểu cho hàm khởi tạo của một lớp kế thừa từ Service.
// Kiểu này cụ thể hơn nhiều so với kiểu 'Function' chung chung.
export type ServiceConstructor<T extends Service> = new (...args: unknown[]) => T;

/**
 * @name Locator
 * @class
 * @description Một lớp triển khai mẫu thiết kế Service Locator để quản lý các dịch vụ toàn cục.
 */
export class Locator {
    // Chú thích: Một thuộc tính chỉ đọc và private, là một cấu trúc Map.
    // Nó ánh xạ từ hàm khởi tạo (lớp) của dịch vụ tới thể hiện (instance) duy nhất của dịch vụ đó.
    // Sử dụng 'ServiceConstructor' làm key để đảm bảo an toàn kiểu.
    private readonly _services: Map<ServiceConstructor<Service>, Service> = new Map();

    /**
     * @name register
     * @method
     * @description Đăng ký một thể hiện của dịch vụ vào locator.
     * @param {Service} instance - Thể hiện của dịch vụ cần đăng ký.
     */
    public register(instance: Service): void {
        // Lấy hàm khởi tạo (lớp) của thể hiện dịch vụ để dùng làm key.
        const constructor = instance.constructor as ServiceConstructor<Service>;
        // Đăng ký thể hiện vào Map với key là chính lớp của nó.
        this._services.set(constructor, instance);
    } // Kết thúc phương thức register.

    /**
     * @name resolve
     * @method
     * @template T - Một kiểu bất kỳ kế thừa từ 'Service'.
     * @description Truy xuất một dịch vụ đã được đăng ký dựa trên kiểu (lớp) của nó.
     * @param {ServiceConstructor<T>} kind - Lớp (hàm khởi tạo) của dịch vụ cần truy xuất.
     * @returns {T | undefined} - Trả về thể hiện của dịch vụ nếu tìm thấy, ngược lại trả về 'undefined'.
     */
    public resolve<T extends Service>(kind: ServiceConstructor<T>): T | undefined {
        // Lấy dịch vụ từ Map dựa trên lớp (hàm khởi tạo) được cung cấp.
        const instance = this._services.get(kind);
        // Trả về thể hiện đã được ép kiểu về đúng kiểu generic T.
        return instance as T | undefined;
    } // Kết thúc phương thức resolve.
} // Kết thúc lớp Locator.
