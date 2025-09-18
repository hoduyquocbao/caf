// Chú thích: File này đóng vai trò là điểm vào (entry point) cho module 'schema'.
// Nó gom và xuất (export) tất cả các lớp và enum công khai từ module.
// Điều này cho phép các module khác có thể nhập (import) các thành phần liên quan đến schema
// từ một nguồn duy nhất, ví dụ: `import { Schema, Definition, Rule } from '@/schema';`,
// giúp mã nguồn trở nên gọn gàng và dễ quản lý hơn.

// Xuất tất cả các thành viên từ file 'definition.ts'.
export * from './definition';
// Xuất tất cả các thành viên từ file 'rule.ts'.
export * from './rule';
// Xuất tất cả các thành viên từ file 'schema.ts'.
export * from './schema';
