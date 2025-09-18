// Chú thích: File này đóng vai trò là điểm vào (entry point) cho module 'spatial'.
// Nó gom và xuất (export) tất cả các giao thức và lớp công khai từ module.
// Điều này cho phép các module khác có thể nhập (import) các thành phần liên quan đến không gian
// từ một nguồn duy nhất, ví dụ: `import { Index, Quadtree } from '@/spatial';`,
// giúp mã nguồn trở nên gọn gàng và dễ quản lý hơn.

// Xuất tất cả các thành viên từ file 'protocol.ts' (chứa các interface Rectangle và Index).
export * from './protocol';
// Xuất tất cả các thành viên từ file 'quadtree.ts' (chứa lớp triển khai Quadtree).
export * from './quadtree';
