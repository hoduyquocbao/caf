// Chú thích: File này đóng vai trò là điểm vào (entry point) cho module 'systems'.
// Nó gom và xuất (export) tất cả các lớp và giao thức công khai từ module.

// Xuất các thành viên từ file 'system.ts'.
export * from './system';
// Xuất các thành viên từ file 'manager.ts'.
export * from './manager';
// Xuất các thành viên từ các file system cụ thể đã được đổi tên.
export * from './renderer';
export * from './linker';
