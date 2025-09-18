// Chú thích: File này đóng vai trò là điểm vào (entry point) cho module 'events'.
// Nó gom và xuất (export) tất cả các lớp công khai từ module.
// Điều này cho phép các module khác có thể nhập (import) các thành phần liên quan đến sự kiện
// từ một nguồn duy nhất, ví dụ: `import { Event, Messenger } from '@/events';`,
// giúp mã nguồn trở nên gọn gàng và dễ quản lý hơn.

// Xuất tất cả các thành viên từ file 'mousedata.ts'.
export * from './mousedata';
// Xuất tất cả các thành viên từ file 'event.ts'.
export * from './event';
// Xuất tất cả các thành viên từ file 'messenger.ts'.
export * from './messenger';
