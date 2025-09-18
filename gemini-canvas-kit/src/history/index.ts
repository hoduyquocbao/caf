// Chú thích: File này đóng vai trò là điểm vào (entry point) cho module 'history'.
// Nó gom và xuất (export) tất cả các lớp và giao thức công khai từ module.
// Điều này cho phép các module khác có thể nhập (import) các thành phần liên quan đến undo/redo
// từ một nguồn duy nhất, ví dụ: `import { History, Command } from '@/history';`,
// giúp mã nguồn trở nên gọn gàng và dễ quản lý hơn.

// Xuất tất cả các thành viên từ file 'command.ts'.
export * from './command';
// Xuất tất cả các thành viên từ file 'composite.ts'.
export * from './composite';
// Xuất tất cả các thành viên từ file 'mutate.ts'.
export * from './mutate';
// Xuất tất cả các thành viên từ file 'history.ts'.
export * from './history';
