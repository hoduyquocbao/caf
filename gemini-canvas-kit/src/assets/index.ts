// Chú thích: File này đóng vai trò là điểm vào (entry point) cho module 'assets'.
// Nó gom và xuất (export) tất cả các lớp công khai từ module.
// Điều này cho phép các module khác có thể nhập (import) các thành phần liên quan đến tài sản
// từ một nguồn duy nhất, ví dụ: `import { Style, Manager } from '@/assets';`,
// giúp mã nguồn trở nên gọn gàng và dễ quản lý hơn.

// Xuất tất cả các thành viên từ file 'style.ts'.
export * from './style';
// Xuất tất cả các thành viên từ file 'manager.ts'.
export * from './manager';
