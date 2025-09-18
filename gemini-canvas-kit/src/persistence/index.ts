// Chú thích: File này đóng vai trò là điểm vào (entry point) cho module 'persistence'.
// Nó gom và xuất (export) tất cả các lớp và giao thức công khai từ module.
// Điều này cho phép các module khác có thể nhập (import) các thành phần liên quan đến lưu trữ
// từ một nguồn duy nhất, ví dụ: `import { Snapshot, Adapter, Manager } from '@/persistence';`,
// giúp mã nguồn trở nên gọn gàng và dễ quản lý hơn.

// Xuất tất cả các thành viên từ file 'snapshot.ts'.
export * from './snapshot';
// Xuất tất cả các thành viên từ file 'adapter.ts'.
export * from './adapter';
// Xuất tất cả các thành viên từ file 'manager.ts'.
export * from './manager';
