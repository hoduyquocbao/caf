// Chú thích: File này định nghĩa lớp 'Engine'.
// 'Engine' là bộ não thực thi của "Conversation Workflow Agent".

// Nhập các thành phần cần thiết.
import { Context, Entity } from '../core';
import { Servicable } from '../services'; // Nhập protocol đã được đổi tên
import { Status } from './status';
import { Runnable } from './runnable';
import { Executableable, Stateable, Linkable, Valuable } from '../components';

/**
 * @name Engine
 * @class
 * @implements {Servicable}
 * @description Lớp điều phối chính của quá trình mô phỏng.
 */
export class Engine implements Servicable {
    private readonly _runners: Map<string, Runnable> = new Map();
    private _queue: Entity[] = [];
    private _pending: Map<Entity, unknown> = new Map();

    /**
     * @name register
     * @method
     * @description Đăng ký một Runnable mới với engine.
     * @param {string} name - Tên của runner.
     * @param {Runnable} runner - Thể hiện của runner.
     */
    public register(name: string, runner: Runnable): void {
        this._runners.set(name, runner);
    }

    /**
     * @name start
     * @method
     * @description Bắt đầu một phiên mô phỏng mới.
     * @param {Context} _context - Context của ứng dụng.
     */
    public start(_context: Context): void {
        this._queue = [];
        this._pending.clear();
        // TODO: Tìm các node bắt đầu và thêm vào hàng đợi.
    }

    /**
     * @name step
     * @method
     * @description Thực hiện một bước trong quá trình mô phỏng.
     * @param {Context} context - Context của ứng dụng.
     */
    public step(context: Context): void {
        if (this._queue.length === 0) {
            return;
        }

        const entity = this._queue.shift()!;
        const executable = context.get(entity, Executableable);
        const stateable = context.get(entity, Stateable);

        if (!executable || !stateable) {
            return;
        }

        const runner = this._runners.get(executable.runner);
        if (!runner) {
            stateable.state = 'failed';
            stateable.error = `Runner "${executable.runner}" không tồn tại.`;
            return;
        }

        stateable.state = 'running';
        const status = runner.execute(context, entity);
        stateable.state = status.toString().toLowerCase();

        if (status === Status.SUCCESS) {
            this.enqueueNext(context, entity);
        } else if (status === Status.PENDING) {
            this._pending.set(entity, {});
        }
    }

    private enqueueNext(_context: Context, _currentEntity: Entity): void {
        // TODO: Triển khai logic duyệt đồ thị.
        console.warn('Engine.enqueueNext() chưa được triển khai.');
    }

    /**
     * @name resume
     * @method
     * @description Tiếp tục thực thi một entity bất đồng bộ đã hoàn thành.
     * @param {Context} context - Context của ứng dụng.
     * @param {Entity} entity - Entity đã hoàn thành.
     * @param {unknown} _outcome - Kết quả từ tác vụ.
     */
    public resume(context: Context, entity: Entity, _outcome: unknown): void {
        if (!this._pending.has(entity)) {
            return;
        }
        this._pending.delete(entity);
        const stateable = context.get(entity, Stateable);
        if (stateable) {
            stateable.state = 'success';
        }
        this.enqueueNext(context, entity);
    }
}
