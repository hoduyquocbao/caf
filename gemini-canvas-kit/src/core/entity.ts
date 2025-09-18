// Chú thích: File này định nghĩa một bí danh kiểu (TypeAlias) cho 'Entity'.
// 'Entity' đại diện cho một định danh duy nhất, nhẹ và không thay đổi (immutable unique identifier)
// để tham chiếu đến một đối tượng logic trong môi trường làm việc (workspace).
// Về bản chất, 'Entity' chỉ là một con số, hoàn toàn không chứa dữ liệu hay hành vi,
// giúp cho việc quản lý và truy vấn trở nên hiệu quả và đơn giản.

/**
 * @name Entity
 * @description Định nghĩa một 'Entity' là một kiểu số nguyên.
 * Đây là định danh duy nhất cho mỗi đối tượng trong hệ thống ECS.
 * Using a type alias provides semantic meaning and allows for easy changes in the future.
 */
export type Entity = number;
