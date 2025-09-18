// Chú thích: File này định nghĩa lớp 'Clock', một tiện ích để quản lý thời gian
// và tính toán khoảng thời gian trôi qua (delta time) giữa các khung hình (frames).
// Delta time là một khái niệm cực kỳ quan trọng trong các ứng dụng tương tác,
// đặc biệt là trong các hệ thống vật lý (physics) và hoạt ảnh (animation),
// để đảm bảo rằng các chuyển động và thay đổi diễn ra mượt mà và độc lập với tốc độ khung hình (frame rate).

/**
 * @name Clock
 * @class
 * @description Một lớp tiện ích để theo dõi thời gian và tính toán delta time.
 */
export class Clock {
    // Chú thích: Một thuộc tính private để lưu trữ dấu thời gian (timestamp) của lần gọi 'tick' trước đó.
    // Dấu thời gian này được lấy từ `performance.now()`, có độ chính xác cao, phù hợp cho animation.
    // Giá trị ban đầu được thiết lập ngay khi một thể hiện của Clock được tạo ra.
    private _previous: number = performance.now();

    /**
     * @name tick
     * @method
     * @description Cập nhật đồng hồ và trả về khoảng thời gian (tính bằng giây) đã trôi qua kể từ lần gọi 'tick' cuối cùng.
     * @returns {number} - Khoảng thời gian delta, tính bằng giây.
     */
    public tick(): number {
        // Lấy dấu thời gian hiện tại để so sánh.
        const current = performance.now();
        // Tính toán khoảng thời gian đã trôi qua (elapsed time) bằng mili giây.
        const elapsed = current - this._previous;
        // Cập nhật lại dấu thời gian trước đó bằng thời gian hiện tại, chuẩn bị cho lần gọi tiếp theo.
        this._previous = current;
        // Trả về khoảng thời gian đã trôi qua, chuyển đổi từ mili giây sang giây để tiện sử dụng trong các tính toán vật lý.
        return elapsed / 1000;
    } // Kết thúc phương thức tick.
} // Kết thúc lớp Clock.
