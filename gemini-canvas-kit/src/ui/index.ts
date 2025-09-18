// Chú thích: File này đóng vai trò là điểm vào (entry point) cho module 'ui'.
// Nó gom và xuất (export) tất cả các lớp và giao diện công khai từ module.
// Điều này cho phép các module khác có thể nhập (import) các thành phần liên quan đến trạng thái UI
// từ một nguồn duy nhất, ví dụ: `import { State, Notification } from '@/ui';`,
// giúp mã nguồn trở nên gọn gàng và dễ quản lý hơn.

// Xuất tất cả các thành viên từ file 'state.ts'.
export * from './state';
