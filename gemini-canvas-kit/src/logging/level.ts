// Chú thích: File này định nghĩa kiểu liệt kê (Enum) 'Level'.
// 'Level' xác định các cấp độ nghiêm trọng khác nhau của một thông điệp log.
// Việc sử dụng Enum giúp chuẩn hóa các cấp độ log trong toàn bộ ứng dụng,
// làm cho việc lọc và xử lý log trở nên nhất quán và dễ dàng hơn.
// Sử dụng string enum giúp cho output của log dễ đọc hơn.

/**
 * @name Level
 * @enum
 * @description Định nghĩa các cấp độ nghiêm trọng của một thông điệp log.
 */
export enum Level {
    // Chú thích: Cấp độ DEBUG, dành cho các thông tin gỡ lỗi chi tiết, thường chỉ được kích hoạt trong môi trường phát triển.
    DEBUG = 'DEBUG',

    // Chú thích: Cấp độ INFO, dành cho các thông báo thông tin chung về các sự kiện quan trọng trong hoạt động của ứng dụng.
    INFO = 'INFO',

    // Chú thích: Cấp độ WARNING, dành cho các cảnh báo về các vấn đề tiềm ẩn không gây lỗi ngay lập tức nhưng cần được chú ý.
    WARNING = 'WARNING',

    // Chú thích: Cấp độ ERROR, dành cho các lỗi đã xảy ra trong quá trình hoạt động nhưng không làm ứng dụng dừng lại hoàn toàn.
    ERROR = 'ERROR',

    // Chú thích: Cấp độ CRITICAL, dành cho các lỗi hệ thống nghiêm trọng có thể làm ảnh hưởng lớn đến hoạt động hoặc làm sập ứng dụng.
    CRITICAL = 'CRITICAL',
}
