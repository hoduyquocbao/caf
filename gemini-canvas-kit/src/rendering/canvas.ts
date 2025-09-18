// Chú thích: File này định nghĩa lớp 'Canvas'.
// 'Canvas' là một lớp triển khai cụ thể của giao thức 'Renderer',
// sử dụng API của HTML5 Canvas để thực hiện các thao tác vẽ.
// Nó dịch các lời gọi API trừu tượng từ 'Renderer' (như shape, path)
// thành các lệnh gọi Canvas 2D API cụ thể (như fillRect, stroke).

// Nhập các thành phần cần thiết.
import { Renderer } from './renderer';         // Nhập giao thức 'Renderer' để triển khai.
import { Matrix } from '../utilities/matrix'; // Nhập 'Matrix' để xử lý các phép biến đổi.
import { Style } from '../assets/style';       // Nhập 'Style' để áp dụng các thuộc tính hình ảnh.

/**
 * @name Canvas
 * @class
 * @implements {Renderer}
 * @description Một lớp renderer cụ thể cho HTML5 Canvas.
 */
export class Canvas implements Renderer {
    // Chú thích: Tham chiếu private đến phần tử DOM <canvas> mà renderer này sẽ vẽ lên.
    private readonly _element: HTMLCanvasElement;
    // Chú thích: Tham chiếu private đến đối tượng context 2D của canvas, nơi chứa tất cả các API vẽ.
    private readonly _context: CanvasRenderingContext2D;

    /**
     * @constructor
     * @param {HTMLCanvasElement} element - Phần tử <canvas> để renderer gắn vào.
     */
    constructor(element: HTMLCanvasElement) {
        // Lưu tham chiếu đến phần tử canvas.
        this._element = element;
        // Lấy context 2D từ canvas.
        const context = this._element.getContext('2d');
        // Nếu không lấy được context (ví dụ: trình duyệt không hỗ trợ), báo lỗi.
        if (!context) {
            throw new Error('Không thể lấy được context 2D để render.');
        }
        // Lưu tham chiếu đến context.
        this._context = context;
    }

    /** @inheritdoc */
    public clear(): void {
        // Sử dụng API của context để xóa toàn bộ vùng vẽ của canvas.
        this._context.clearRect(0, 0, this._element.width, this._element.height);
    }

    // Chú thích: Phương thức private để áp dụng một ma trận biến đổi vào context của canvas.
    private applyTransform(transform: Matrix): void {
        // setTransform reset ma trận biến đổi của canvas về ma trận được cung cấp.
        this._context.setTransform(transform.a, transform.b, transform.c, transform.d, transform.e, transform.f);
    }

    // Chú thích: Phương thức private để áp dụng các thuộc tính từ một đối tượng Style vào context.
    private applyStyle(style: Style): void {
        // Sử dụng phương thức toString() của Color để lấy chuỗi màu CSS.
        this._context.fillStyle = style.fill.toString();
        this._context.strokeStyle = style.stroke.toString();
        // Thiết lập độ dày của đường viền.
        this.  _context.lineWidth = style.weight;
    }

    /** @inheritdoc */
    public path(data: any, transform: Matrix, style: Style): void {
        // TODO: Triển khai logic vẽ đường dẫn (path).
        // Logic này có thể bao gồm việc tạo một đối tượng Path2D từ dữ liệu SVG path,
        // sau đó áp dụng transform và style trước khi vẽ.
        this._context.save(); // Lưu trạng thái context hiện tại.
        this.applyTransform(transform); // Áp dụng ma trận biến đổi.
        this.applyStyle(style); // Áp dụng style.
        // Ví dụ: this._context.stroke(new Path2D(data as string));
        this._context.restore(); // Khôi phục lại trạng thái context.
    }

    /** @inheritdoc */
    public shape(data: { type: string, [key: string]: any }, transform: Matrix, style: Style): void {
        // Lưu trạng thái context (transform, style, etc.) trước khi thay đổi.
        this._context.save();
        // Áp dụng ma trận biến đổi cho hình dạng.
        this.applyTransform(transform);
        // Áp dụng các thuộc tính style.
        this.applyStyle(style);

        // Kiểm tra loại hình dạng để gọi hàm vẽ tương ứng.
        if (data.type === 'rectangle') {
            // Vẽ hình chữ nhật. Tọa độ (0,0) vì vị trí đã được xử lý bởi ma trận biến đổi.
            this._context.fillRect(0, 0, data.width, data.height);
            this._context.strokeRect(0, 0, data.width, data.height);
        }
        // TODO: Thêm các loại hình dạng khác (ví dụ: 'circle').

        // Khôi phục lại trạng thái context về như trước khi vẽ hình dạng này.
        this._context.restore();
    }

    /** @inheritdoc */
    public text(data: any, transform: Matrix, style: Style): void {
        // TODO: Triển khai logic vẽ văn bản.
        // Cần thiết lập font, alignment, sau đó áp dụng transform và fillText.
    }

    /** @inheritdoc */
    public image(data: any, transform: Matrix): void {
        // TODO: Triển khai logic vẽ hình ảnh.
        // Cần xử lý việc tải ảnh, sau đó áp dụng transform và drawImage.
    }
}
