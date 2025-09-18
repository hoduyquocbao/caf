// Chú thích: File này định nghĩa Giao thức (Protocol) 'System'.
// 'System' là một đơn vị logic độc lập, có trách nhiệm thực hiện một phần
// cụ thể của logic ứng dụng. Các system hoạt động trên các tập hợp entity
// có chứa các component nhất định. Ví dụ: 'MovementSystem' sẽ hoạt động trên
// tất cả các entity có cả 'Positionable' và 'Movable'. Kiến trúc này giúp tách biệt
// các mối quan tâm (separation of concerns) và giữ cho logic được tổ chức.

// Nhập lớp 'Workspace' thực sự để sử dụng làm kiểu tham chiếu.
import { Workspace } from '../workspace/workspace';

/**
 * @name System
 * @interface
 * @description Một giao thức định nghĩa hợp đồng chung cho tất cả các system,
 * bao gồm các phương thức vòng đời để 'System Manager' có thể quản lý và thực thi chúng một cách nhất quán.
 */
export interface System {
    /**
     * @name initialize
     * @method
     * @description (Tùy chọn) Được gọi một lần khi 'Workspace' khởi tạo.
     * Dùng để thiết lập trạng thái ban đầu hoặc đăng ký các listener sự kiện cần thiết.
     * @param {Workspace} workspace - Tham chiếu đến workspace chính của ứng dụng.
     */
    initialize?(workspace: Workspace): void;

    /**
     * @name update
     * @method
     * @description (Bắt buộc) Được gọi trong mỗi chu kỳ của vòng lặp chính (main loop).
     * Đây là nơi chứa logic chính của system, được thực thi mỗi frame.
     * @param {number} delta - Thời gian trôi qua (tính bằng giây) kể từ lần cập nhật trước.
     * @param {Workspace} workspace - Tham chiếu đến workspace chính của ứng dụng.
     */
    update(delta: number, workspace: Workspace): void;

    /**
     * @name destroy
     * @method
     * @description (Tùy chọn) Được gọi một lần khi 'Workspace' đóng lại.
     * Dùng để dọn dẹp tài nguyên hoặc hủy đăng ký các listener.
     * @param {Workspace} workspace - Tham chiếu đến workspace chính của ứng dụng.
     */
    destroy?(workspace: Workspace): void;
}
