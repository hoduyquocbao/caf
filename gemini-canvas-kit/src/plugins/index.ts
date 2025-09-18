// Chú thích: File này đóng vai trò là điểm vào (entry point) cho module 'plugins'.
// Nó gom và xuất (export) tất cả các giao thức và lớp công khai từ module.
// Điều này cho phép các module khác có thể nhập (import) các thành phần liên quan đến plugin
// từ một nguồn duy nhất, ví dụ: `import { Plugin, Manager } from '@/plugins';`,
// giúp mã nguồn trở nên gọn gàng và dễ quản lý hơn.

// Xuất tất cả các thành viên từ file 'plugin.ts'.
export * from './plugin';
// Xuất tất cả các thành viên từ file 'manager.ts'.
export * from './manager';
