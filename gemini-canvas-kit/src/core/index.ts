// Chú thích: File này đóng vai trò là điểm vào (entry point) cho module 'core'.
// Nó chịu trách nhiệm "gom" và "xuất" (export) tất cả các định nghĩa công khai (public)
// từ các file khác trong cùng module.
// Điều này cho phép các module khác có thể nhập (import) mọi thứ từ 'core'
// chỉ bằng một dòng lệnh, ví dụ: `import { Context, Entity } from 'core';`,
// thay vì phải nhập từ từng file riêng lẻ, giúp mã nguồn trở nên gọn gàng và dễ quản lý hơn.

// Xuất tất cả các thành viên đã được export từ file 'entity.ts'.
export * from './entity';
// Xuất tất cả các thành viên đã được export từ file 'anyable.ts'.
export * from './anyable';
// Xuất tất cả các thành viên đã được export từ file 'context.ts'.
export * from './context';
