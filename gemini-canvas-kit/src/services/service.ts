// Chú thích: File này định nghĩa Giao thức (Protocol) 'Service'.
// 'Service' là một "marker protocol" (giao thức đánh dấu). Bất kỳ lớp nào
// đại diện cho một dịch vụ toàn cục, có vòng đời dài trong ứng dụng (ví dụ: 'Context', 'Renderer', 'Messenger')
// đều phải tuân thủ giao thức này để có thể được đăng ký và quản lý bởi 'Locator'.
// Nó không định nghĩa bất kỳ phương thức hay thuộc tính nào, mà chỉ tồn tại với mục đích
// ràng buộc kiểu trong hệ thống generic của TypeScript.

/**
 * @name Service
 * @interface
 * @description Một giao thức đánh dấu cho tất cả các lớp dịch vụ.
 * Bất kỳ lớp nào triển khai giao thức này đều có thể được quản lý bởi Service Locator.
 * Trong TypeScript, một interface rỗng là một cách hiệu quả để tạo một 'marker'.
 */
export interface Service {}
