// Chú thích: File này định nghĩa Giao thức (Protocol) 'Anyable'.
// 'Anyable' là một "marker protocol" (giao thức đánh dấu). Bất kỳ lớp dữ liệu nào
// đóng vai trò là một 'trait' (một thành phần dữ liệu -able) trong hệ thống
// đều phải tuân thủ giao thức này.
// Nó không định nghĩa bất kỳ thuộc tính hay phương thức nào, mà chỉ tồn tại
// để hệ thống kiểu của TypeScript có thể nhận diện và áp đặt ràng buộc một cách
// chung chung (generic) lên tất cả các loại component hợp lệ.

/**
 * @name Anyable
 * @description Một giao thức đánh dấu cho tất cả các component (trait).
 * Bất kỳ đối tượng nào triển khai giao thức này đều được coi là một component
 * hợp lệ có thể được thêm vào một 'Entity' trong 'Context'.
 * This acts as a constraint for generic types in the Context class.
 * Trong TypeScript, một interface rỗng hoạt động như một "marker" hiệu quả.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface Anyable {}
