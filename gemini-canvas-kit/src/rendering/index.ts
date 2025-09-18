// Chú thích: File này đóng vai trò là điểm vào (entry point) cho module 'rendering'.
// Nó gom và xuất (export) tất cả các giao thức và lớp công khai từ module.
// Điều này cho phép các module khác có thể nhập (import) các thành phần liên quan đến rendering
// từ một nguồn duy nhất, ví dụ: `import { Renderer, Viewport } from '@/rendering';`,
// giúp mã nguồn trở nên gọn gàng và dễ quản lý hơn.

// Xuất tất cả các thành viên từ file 'viewport.ts'.
export * from './viewport';
// Xuất tất cả các thành viên từ file 'renderer.ts'.
export * from './renderer';
// Xuất tất cả các thành viên từ file 'canvas.ts'.
export * from './canvas';
