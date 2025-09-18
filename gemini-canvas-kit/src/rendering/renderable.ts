// Chú thích: File này định nghĩa Giao thức (Protocol) 'Renderable' và các cấu trúc dữ liệu liên quan.
// 'Renderable' cung cấp một API trừu tượng, chuẩn hóa và an toàn về kiểu cho việc vẽ.

// Nhập các thành phần cần thiết.
import { Matrix } from '../utilities/matrix';
import { Style } from '../assets/style';
import { Servicable } from '../services'; // Nhập protocol đã được đổi tên

// Các cấu trúc dữ liệu cho lệnh vẽ.
export interface ShapeRectangle { type: 'rectangle'; width: number; height: number; }
export interface ShapeCircle { type: 'circle'; radius: number; }
export type ShapeData = ShapeRectangle | ShapeCircle;
export type PathData = string;
export type TextData = { content: string; font?: string; size?: number; };
export type ImageData = HTMLImageElement;

/**
 * @name Renderable
 * @interface
 * @extends {Servicable}
 * @description Một giao thức định nghĩa API chuẩn cho một đối tượng có khả năng vẽ.
 * Nó cũng là một 'Servicable' để có thể được quản lý bởi Locator.
 */
export interface Renderable extends Servicable {
    /** @inheritdoc */
    clear(): void;
    /** @inheritdoc */
    path(data: PathData, transform: Matrix, style: Style): void;
    /** @inheritdoc */
    shape(data: ShapeData, transform: Matrix, style: Style): void;
    /** @inheritdoc */
    text(data: TextData, transform: Matrix, style: Style): void;
    /** @inheritdoc */
    image(data: ImageData, transform: Matrix): void;
}
