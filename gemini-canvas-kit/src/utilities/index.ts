// Chú thích: File này đóng vai trò là điểm vào (entry point) cho module 'utilities'.
// Nó gom và xuất (export) tất cả các lớp và kiểu dữ liệu tiện ích từ module.
// Điều này cho phép các module khác có thể nhập (import) các tiện ích cần thiết
// từ một nguồn duy nhất, ví dụ: `import { Vector, Color } from '@/utilities';`,
// giúp mã nguồn trở nên gọn gàng và dễ bảo trì hơn.

// Xuất tất cả các thành viên từ file 'json.ts'.
export * from './json';
// Xuất tất cả các thành viên từ file 'clock.ts'.
export * from './clock';
// Xuất tất cả các thành viên từ file 'vector.ts'.
export * from './vector';
// Xuất tất cả các thành viên từ file 'matrix.ts'.
export * from './matrix';
// Xuất tất cả các thành viên từ file 'color.ts'.
export * from './color';
