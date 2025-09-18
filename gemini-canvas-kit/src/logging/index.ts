// Chú thích: File này đóng vai trò là điểm vào (entry point) cho module 'logging'.
// Nó gom và xuất (export) tất cả các lớp, giao thức, và enum công khai từ module.

// Xuất tất cả các thành viên từ file 'level.ts'.
export * from './level';
// Xuất tất cả các thành viên từ file 'loggable.ts' đã được đổi tên.
export * from './loggable';
// Xuất tất cả các thành viên từ file 'console.ts'.
export * from './console';
