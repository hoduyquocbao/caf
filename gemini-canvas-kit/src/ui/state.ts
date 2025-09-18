// Chú thích: File này định nghĩa lớp 'State'.
// Lớp 'State' là một nơi tập trung để quản lý trạng thái của các thành phần
// giao diện người dùng (UI) không thuộc canvas. Ví dụ: công cụ nào đang được chọn,
// các entity nào đang được chọn để hiển thị trên bảng thuộc tính, các thông báo, v.v.
// Việc tách biệt trạng thái UI này khỏi 'Context' giúp cho 'Context' chỉ tập trung
// vào trạng thái của dữ liệu nghiệp vụ cốt lõi, trong khi 'State' tập trung vào
// những gì người dùng thấy và tương tác bên ngoài vùng vẽ chính.

// Nhập các thành phần cần thiết.
import { Entity } from '../core/entity';     // Nhập 'Entity' để sử dụng trong danh sách lựa chọn.
import { Service } from '../services/service'; // Nhập 'Service' để đánh dấu đây là một dịch vụ.

/**
 * @name Notification
 * @interface
 * @description Định nghĩa cấu trúc cho một đối tượng thông báo cho người dùng.
 */
export interface Notification {
    // ID duy nhất của thông báo.
    id: string;
    // Nội dung thông báo.
    message: string;
    // Cấp độ của thông báo, ảnh hưởng đến cách nó được hiển thị.
    level: 'info' | 'warning' | 'error';
    // Thời gian hiển thị thông báo (tính bằng mili giây), nếu không có sẽ hiển thị vô hạn.
    duration?: number;
}

/**
 * @name State
 * @class
 * @implements {Service}
 * @description Một lớp quản lý trạng thái của UI, được thiết kế để hoạt động như một service.
 */
export class State implements Service {
    // Chú thích: Chuỗi định danh công cụ đang được chọn trên thanh công cụ (ví dụ: 'select', 'pan', 'connect').
    public tool: string = 'select';

    // Chú thích: Một danh sách cache chứa ID của các entity đang được chọn, dùng để hiển thị thông tin trên bảng thuộc tính.
    public selection: Entity[] = [];

    // Chú thích: Một chuỗi biểu diễn trạng thái chung của ứng dụng để hiển thị cho người dùng (ví dụ: 'ready', 'saving', 'simulating').
    public status: string = 'ready';

    // Chú thích: Một chuỗi tùy chọn, chứa tên của cửa sổ modal đang được hiển thị (ví dụ: 'settings', 'export'), hoặc undefined nếu không có.
    public modal: string | undefined = undefined;

    // Chú thích: Một danh sách các đối tượng thông báo đang chờ được hiển thị cho người dùng.
    public notifications: Notification[] = [];

    // Chú thích: Một chuỗi định danh kiểu con trỏ chuột cần hiển thị (ví dụ: 'default', 'pointer', 'grabbing'), tuân thủ các giá trị CSS cursor.
    public cursor: string = 'default';

    // Chú thích: Trong một ứng dụng thực tế, lớp này sẽ có các phương thức để thay đổi trạng thái
    // (ví dụ: setTool(tool: string)), và các thay đổi này sẽ kích hoạt cập nhật UI
    // thông qua hệ thống phản ứng (reactivity) của framework (ví dụ: React state, Zustand, Redux).
    // Hiện tại, nó là một container trạng thái với các thuộc tính public.
}
