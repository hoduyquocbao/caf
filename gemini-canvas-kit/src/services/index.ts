// Chú thích: File này đóng vai trò là điểm vào (entry point) cho module 'services'.
// Nó gom và xuất (export) tất cả các lớp và giao thức công khai từ module.
// Điều này cho phép các module khác có thể nhập (import) các thành phần cần thiết
// từ một nguồn duy nhất, ví dụ: `import { Locator, Service } from '@/services';`,
// giúp mã nguồn trở nên gọn gàng và dễ quản lý hơn.

// Xuất tất cả các thành viên từ file 'service.ts'.
export * from './service';
// Xuất tất cả các thành viên từ file 'locator.ts'.
export * from './locator';
