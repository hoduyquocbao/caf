// Chú thích: File này định nghĩa một bí danh kiểu (TypeAlias) cho 'Json'.
// Kiểu 'Json' này được định nghĩa một cách đệ quy để biểu diễn bất kỳ cấu trúc dữ liệu JSON hợp lệ nào.
// Việc có một kiểu tường minh cho JSON giúp hệ thống TypeScript có thể kiểm tra kiểu tĩnh,
// đảm bảo tính toàn vẹn của dữ liệu khi nó được truyền giữa các hệ thống con, được lưu trữ, hoặc được định nghĩa trong schema.

/**
 * @name Json
 * @description Một kiểu đệ quy đại diện cho bất kỳ giá trị JSON hợp lệ nào.
 * Nó có thể là một giá trị nguyên thủy (string, number, boolean, null),
 * một mảng chứa các giá trị Json, hoặc một đối tượng có các key là chuỗi và value là các giá trị Json.
 */
export type Json =
  | string // Một giá trị chuỗi, ví dụ: "hello".
  | number // Một giá trị số, ví dụ: 123 hoặc 3.14.
  | boolean // Một giá trị boolean, 'true' hoặc 'false'.
  | null // Giá trị null.
  | Json[] // Một mảng chứa các giá trị Json khác, ví dụ: [1, "hai", true].
  | { [key: string]: Json }; // Một đối tượng có các key là chuỗi và value là các giá trị Json khác.
