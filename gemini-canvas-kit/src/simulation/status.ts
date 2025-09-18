// Chú thích: File này định nghĩa kiểu liệt kê (Enum) 'Status'.
// 'Status' xác định các kết quả có thể có sau khi một 'Runner' (một đơn vị logic)
// thực thi một node trong workflow. Việc có một bộ trạng thái chuẩn hóa giúp
// 'Simulation Engine' có thể quyết định hành động tiếp theo một cách nhất quán
// (ví dụ: đi theo nhánh thành công, dừng lại ở nhánh thất bại, hoặc chờ đợi một tác vụ bất đồng bộ).

/**
 * @name Status
 * @enum
 * @description Định nghĩa các kết quả có thể có sau khi một 'Runner' thực thi một hành động.
 */
export enum Status {
    // Chú thích: Trạng thái cho biết tác vụ đã hoàn thành một cách thành công.
    // Engine sẽ tiếp tục đi theo các kết nối ra từ node này.
    SUCCESS = 'SUCCESS',

    // Chú thích: Trạng thái cho biết tác vụ đã gặp lỗi và thất bại.
    // Engine có thể dừng lại hoặc đi theo một nhánh xử lý lỗi riêng.
    FAILURE = 'FAILURE',

    // Chú thích: Trạng thái cho biết tác vụ là bất đồng bộ và đã được bắt đầu,
    // nhưng chưa hoàn thành. Engine sẽ không đi tiếp từ node này ngay lập tức,
    // mà sẽ chờ một tín hiệu 'resume' từ bên ngoài.
    PENDING = 'PENDING',
}
