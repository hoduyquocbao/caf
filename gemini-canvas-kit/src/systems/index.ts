// Chú thích: File này đóng vai trò là điểm vào (entry point) cho module 'systems'.
// Nó gom và xuất (export) tất cả các giao thức và lớp công khai từ module.
// Điều này cho phép các module khác có thể nhập (import) các thành phần liên quan đến system
// từ một nguồn duy nhất, ví dụ: `import { System, Manager } from '@/systems';`,
// giúp mã nguồn trở nên gọn gàng và dễ quản lý hơn.

// Xuất tất cả các thành viên từ file 'system.ts'.
export * from './system';
// Xuất tất cả các thành viên từ file 'manager.ts'.
export * from './manager';
