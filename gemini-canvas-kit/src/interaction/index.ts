// Chú thích: File này đóng vai trò là điểm vào (entry point) cho module 'interaction'.
// Nó gom và xuất (export) tất cả các giao thức và lớp công khai từ module.
// Điều này cho phép các module khác có thể nhập (import) các thành phần liên quan đến tương tác
// từ một nguồn duy nhất, ví dụ: `import { Mode, Manager } from '@/interaction';`,
// giúp mã nguồn trở nên gọn gàng và dễ quản lý hơn.

// Xuất tất cả các thành viên từ file 'mode.ts'.
export * from './mode';
// Xuất tất cả các thành viên từ file 'manager.ts'.
export * from './manager';
