// Chú thích: File này định nghĩa lớp 'Event', lớp cơ sở cho tất cả các sự kiện
// trong hệ thống. Nó chứa các thông tin chung mà mọi sự kiện đều có,
// bao gồm một tên định danh và một tải trọng dữ liệu (payload).
// Các sự kiện cụ thể có thể kế thừa từ lớp này hoặc đơn giản là sử dụng nó
// với các tên và cấu trúc dữ liệu khác nhau.

/**
 * @name Event
 * @class
 * @description Lớp cơ sở cho tất cả các sự kiện trong hệ thống Pub/Sub.
 */
export class Event {
    // Chú thích: Thuộc tính chỉ đọc, là tên định danh duy nhất của sự kiện.
    // Tên này tuân theo quy ước 'namespace:action' (ví dụ: 'mouse:down', 'history:undo')
    // để giúp việc quản lý và gỡ lỗi trở nên dễ dàng.
    public readonly name: string;

    // Chú thích: Thuộc tính chỉ đọc, là tải trọng (payload) của sự kiện.
    // Đây là một cấu trúc dữ liệu chứa thông tin chi tiết về sự kiện.
    // Kiểu 'any' được sử dụng để mang lại sự linh hoạt tối đa cho các loại sự kiện khác nhau.
    public readonly data: any;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Event.
     * @param {string} name - Tên định danh của sự kiện.
     * @param {any} [data={}] - Dữ liệu của sự kiện, mặc định là một đối tượng rỗng.
     */
    constructor(name: string, data: any = {}) {
        // Gán giá trị cho tên sự kiện.
        this.name = name;
        // Gán giá trị cho dữ liệu sự kiện.
        this.data = data;
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Event.
