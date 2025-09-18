// Chú thích: File này định nghĩa lớp 'Locator', triển khai mẫu thiết kế Service Locator.
// 'Locator' hoạt động như một registry trung tâm cho các dịch vụ (Servicable).

// Nhập protocol đã được đổi tên.
import { Servicable } from './servicable';

// Chú thích: Định nghĩa một bí danh kiểu cho hàm khởi tạo của một lớp kế thừa từ Servicable.
export type ServiceConstructor<T extends Servicable> = new (...args: unknown[]) => T;

/**
 * @name Locator
 * @class
 * @description Một lớp triển khai mẫu Service Locator để quản lý các dịch vụ toàn cục.
 */
export class Locator {
    // Chú thích: Map ánh xạ từ hàm khởi tạo của dịch vụ tới thể hiện của dịch vụ đó.
    private readonly _services: Map<ServiceConstructor<Servicable>, Servicable> = new Map();

    /**
     * @name register
     * @method
     * @description Đăng ký một thể hiện của dịch vụ vào locator.
     * @param {Servicable} instance - Thể hiện của dịch vụ cần đăng ký.
     */
    public register(instance: Servicable): void {
        const constructor = instance.constructor as ServiceConstructor<Servicable>;
        this._services.set(constructor, instance);
    }

    /**
     * @name resolve
     * @method
     * @template T - Một kiểu bất kỳ kế thừa từ 'Servicable'.
     * @description Truy xuất một dịch vụ đã được đăng ký dựa trên kiểu (lớp) của nó.
     * @param {ServiceConstructor<T>} kind - Lớp (hàm khởi tạo) của dịch vụ cần truy xuất.
     * @returns {T | undefined} - Trả về thể hiện của dịch vụ nếu tìm thấy.
     */
    public resolve<T extends Servicable>(kind: ServiceConstructor<T>): T | undefined {
        const instance = this._services.get(kind);
        return instance as T | undefined;
    }
}
