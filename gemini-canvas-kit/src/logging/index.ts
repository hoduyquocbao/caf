// Chú thích: File này đóng vai trò là điểm vào (entry point) cho module 'logging'.
// Nó gom và xuất (export) tất cả các lớp, giao thức, và enum công khai từ module.
// Điều này cho phép các module khác có thể nhập (import) các thành phần liên quan đến logging
// từ một nguồn duy nhất, ví dụ: `import { Logger, Level } from '@/logging';`,
// giúp mã nguồn trở nên gọn gàng và dễ quản lý hơn.

// Xuất tất cả các thành viên từ file 'level.ts'.
export * from './level';
// Xuất tất cả các thành viên từ file 'logger.ts'.
export * from './logger';
// Xuất tất cả các thành viên từ file 'console.ts'.
export * from './console';
