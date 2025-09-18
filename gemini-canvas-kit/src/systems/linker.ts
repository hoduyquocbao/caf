// Chú thích: File này định nghĩa lớp 'Linker'.
// 'Linker' là một system chuyên dụng, có trách nhiệm vẽ các đường kết nối.
// Tên lớp được đổi từ 'LinkRenderSystem' thành 'Linker' để tuân thủ quy tắc đơn từ.

// Nhập các thành phần cần thiết.
import { System, Workspace } from './system';
import { Context } from '../core';
import { Linkable, Positionable, Drawable } from '../components';
import { Renderable, Viewport, Canvas } from '../rendering';
import { Manager as AssetManager } from '../assets';

/**
 * @name Linker
 * @class
 * @implements {System}
 * @description Một system chịu trách nhiệm vẽ tất cả các entity là đường kết nối.
 */
export class Linker implements System {
    /**
     * @name update
     * @method
     * @description Được gọi mỗi frame để vẽ lại các đường kết nối.
     * @param {number} _delta - Thời gian delta.
     * @param {Workspace} workspace - Workspace chính để truy cập các dịch vụ.
     */
    public update(_delta: number, workspace: Workspace): void {
        const context = workspace.services.resolve(Context)!;
        const renderer = workspace.services.resolve(Canvas) as Renderable;
        const viewport = workspace.services.resolve(Viewport)!;
        const assets = workspace.services.resolve(AssetManager)!;

        const view = context.view(Linkable, Drawable);

        for (const entity of view) {
            const link = context.get(entity, Linkable)!;
            const drawable = context.get(entity, Drawable)!;

            const sourcePos = context.get(link.source, Positionable);
            const targetPos = context.get(link.target, Positionable);

            const style = assets.fetch(drawable.style);

            if (sourcePos && targetPos && style) {
                const pathData = `M ${sourcePos.position.x} ${sourcePos.position.y} L ${targetPos.position.x} ${targetPos.position.y}`;
                renderer.path(pathData, viewport.transform, style);
            }
        }
    }
}
