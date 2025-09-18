// Chú thích: File này định nghĩa lớp 'Renderer'.
// Đây là một system cốt lõi, chịu trách nhiệm cho việc hiển thị các đối tượng.
// Tên lớp được đổi từ 'RenderSystem' thành 'Renderer' để tuân thủ quy tắc đơn từ.

// Nhập các thành phần cần thiết.
import { System, Workspace } from './system';
import { Context } from '../core';
import { Positionable, Drawable, Dataable, Boundable } from '../components';
import { Renderable, Viewport, Canvas } from '../rendering';
import { Manager as AssetManager } from '../assets';
import { Matrix } from '../utilities';

/**
 * @name Renderer
 * @class
 * @implements {System}
 * @description Một system chịu trách nhiệm vẽ tất cả các entity có thể hiển thị.
 */
export class Renderer implements System {
    /**
     * @name update
     * @method
     * @description Được gọi mỗi frame để vẽ lại toàn bộ các đối tượng cần thiết.
     * @param {number} _delta - Thời gian delta.
     * @param {Workspace} workspace - Workspace chính để truy cập các dịch vụ.
     */
    public update(_delta: number, workspace: Workspace): void {
        const context = workspace.services.resolve(Context)!;
        const renderer = workspace.services.resolve(Canvas) as Renderable;
        const viewport = workspace.services.resolve(Viewport)!;
        const assets = workspace.services.resolve(AssetManager)!;

        renderer.clear();

        const view = context.view(Positionable, Drawable, Boundable);

        for (const entity of view) {
            const position = context.get(entity, Positionable)!;
            const drawable = context.get(entity, Drawable)!;
            const bounds = context.get(entity, Boundable)!;

            const style = assets.fetch(drawable.style);
            if (!style) {
                console.warn(`Style "${drawable.style}" không tìm thấy.`);
                continue;
            }

            const transform = viewport.transform.translate(position.position.x, position.position.y);

            renderer.shape({ type: 'rectangle', width: bounds.width, height: bounds.height }, transform, style);

            const data = context.get(entity, Dataable);
            if (data) {
                renderer.text({ content: data.type }, transform, style);
            }
        }
    }
}
