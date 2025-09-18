// Chú thích: File này định nghĩa lớp 'Canvas'.
// 'Canvas' là một lớp triển khai cụ thể của giao thức 'Renderer',
// sử dụng API của HTML5 Canvas để thực hiện các thao tác vẽ.
// Nó dịch các lời gọi API trừu tượng và an toàn về kiểu từ 'Renderer'
// thành các lệnh gọi Canvas 2D API cụ thể.

// Nhập các thành phần cần thiết.
import { Renderer, ShapeData, PathData, TextData, ImageData } from './renderer'; // Nhập giao thức và các kiểu dữ liệu mới.
import { Matrix } from '../utilities/matrix';
import { Style } from '../assets/style';

/**
 * @name Canvas
 * @class
 * @implements {Renderer}
 * @description Một lớp renderer cụ thể cho HTML5 Canvas.
 */
export class Canvas implements Renderer {
    // Chú thích: Tham chiếu private đến phần tử DOM <canvas>.
    private readonly _element: HTMLCanvasElement;
    // Chú thích: Tham chiếu private đến đối tượng context 2D của canvas.
    private readonly _context: CanvasRenderingContext2D;

    /** @constructor */
    constructor(element: HTMLCanvasElement) {
        this._element = element;
        const context = this._element.getContext('2d');
        if (!context) {
            throw new Error('Không thể lấy được context 2D để render.');
        }
        this._context = context;
    }

    /** @inheritdoc */
    public clear(): void {
        this._context.clearRect(0, 0, this._element.width, this._element.height);
    }

    // Chú thích: Phương thức private để áp dụng ma trận biến đổi vào context.
    private applyTransform(transform: Matrix): void {
        this._context.setTransform(transform.a, transform.b, transform.c, transform.d, transform.e, transform.f);
    }

    // Chú thích: Phương thức private để áp dụng style vào context.
    private applyStyle(style: Style): void {
        this._context.fillStyle = style.fill.toString();
        this._context.strokeStyle = style.stroke.toString();
        this._context.lineWidth = style.weight;
    }

    /** @inheritdoc */
    public path(_data: PathData, _transform: Matrix, _style: Style): void {
        // TODO: Triển khai logic vẽ đường dẫn (path).
        // Sử dụng tiền tố gạch dưới (_) cho các tham số chưa dùng để tránh lỗi lint.
    }

    /** @inheritdoc */
    public shape(data: ShapeData, transform: Matrix, style: Style): void {
        this._context.save();
        this.applyTransform(transform);
        this.applyStyle(style);

        // Sử dụng switch (hoặc if/else) để xử lý các loại hình dạng khác nhau.
        switch (data.type) {
            case 'rectangle':
                // Vẽ hình chữ nhật.
                this._context.fillRect(0, 0, data.width, data.height);
                this._context.strokeRect(0, 0, data.width, data.height);
                break;
            case 'circle':
                // Vẽ hình tròn.
                this._context.beginPath();
                this._context.arc(0, 0, data.radius, 0, Math.PI * 2);
                this._context.fill();
                this._context.stroke();
                break;
        }

        this._context.restore();
    }

    /** @inheritdoc */
    public text(_data: TextData, _transform: Matrix, _style: Style): void {
        // TODO: Triển khai logic vẽ văn bản.
    }

    /** @inheritdoc */
    public image(_data: ImageData, _transform: Matrix): void {
        // TODO: Triển khai logic vẽ hình ảnh.
    }
}
