// Chú thích: File này đóng vai trò là điểm vào (entry point) cho module 'simulation'.
// Nó gom và xuất (export) tất cả các lớp, giao thức, và enum công khai từ module.
// Điều này cho phép các module khác có thể nhập (import) các thành phần liên quan đến mô phỏng
// từ một nguồn duy nhất, ví dụ: `import { Engine, Runner, Status } from '@/simulation';`,
// giúp mã nguồn trở nên gọn gàng và dễ quản lý hơn.

// Xuất tất cả các thành viên từ file 'status.ts'.
export * from './status';
// Xuất tất cả các thành viên từ file 'runner.ts'.
export * from './runner';
// Xuất tất cả các thành viên từ file 'engine.ts'.
export * from './engine';
