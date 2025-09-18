// Chú thích: File này định nghĩa lớp 'Canvas', một triển khai cụ thể của giao thức 'Renderable'.
// Phiên bản này được cập nhật để tuân thủ quy tắc đặt tên biến đơn từ lowercase.

// Nhập các thành phần cần thiết.
import { Renderable, ShapeData, PathData, TextData, ImageData } from './renderable';
import { Matrix } from '../utilities/matrix';
import { Style } from '../assets/style';

/**
 * @name Canvas
 * @class
 * @implements {Renderable}
 * @description Một lớp renderer cụ thể cho HTML5 Canvas.
 */
export class Canvas implements Renderable {
    private readonly _element: HTMLCanvasElement;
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

    private applyTransform(transform: Matrix): void {
        this._context.setTransform(transform.a, transform.b, transform.c, transform.d, transform.e, transform.f);
    }

    private applyStyle(style: Style): void {
        this._context.fillStyle = style.fill.toString();
        this._context.strokeStyle = style.stroke.toString();
        this._context.lineWidth = style.weight;
    }

    /** @inheritdoc */
    public path(data: PathData, transform: Matrix, style: Style): void {
        this._context.save();
        this.applyTransform(transform);
        this.applyStyle(style);
        const path = new Path2D(data);
        this._context.stroke(path);
        this._context.restore();
    }

    /** @inheritdoc */
    public shape(data: ShapeData, transform: Matrix, style: Style): void {
        this._context.save();
        this.applyTransform(transform);
        this.applyStyle(style);

        switch (data.type) {
            case 'rectangle':
                this._context.fillRect(-data.width / 2, -data.height / 2, data.width, data.height);
                this._context.strokeRect(-data.width / 2, -data.height / 2, data.width, data.height);
                break;
            case 'circle':
                this._context.beginPath();
                this._context.arc(0, 0, data.radius, 0, Math.PI * 2);
                this._context.fill();
                this._context.stroke();
                break;
        }

        this._context.restore();
    }

    /** @inheritdoc */
    public text(data: TextData, transform: Matrix, style: Style): void {
        this._context.save();
        this.applyTransform(transform);
        this.applyStyle(style);

        const size = data.size ?? 12; // 'fontSize' -> 'size'
        const font = data.font ?? 'sans-serif'; // 'fontFace' -> 'font'
        this._context.font = `${size}px ${font}`;

        this._context.textAlign = 'center';
        this._context.textBaseline = 'middle';

        this._context.fillText(data.content, 0, 0);

        this._context.restore();
    }

    /** @inheritdoc */
    public image(_data: ImageData, _transform: Matrix): void {
        // TODO: Triển khai logic vẽ hình ảnh.
    }
}
