// Chú thích: File này định nghĩa lớp 'Engine'.
// 'Engine' là bộ não thực thi của "Conversation Workflow Agent". Nó chịu trách nhiệm
// diễn giải và chạy logic được định nghĩa bởi sơ đồ (graph) trong 'Context'.
// Nó quản lý một hàng đợi thực thi, tìm các node tiếp theo để chạy, và gọi các 'Runner'
// tương ứng, có hỗ trợ các tác vụ bất đồng bộ.

// Nhập các thành phần cần thiết.
import { Context, Entity } from '../core';
import { Service } from '../services';
import { Status } from './status';
import { Runner } from './runner';
// Các component Linkable và Valuable sẽ cần thiết khi triển khai logic duyệt đồ thị.
import { Executableable, Stateable, Linkable, Valuable } from '../components';

/**
 * @name Engine
 * @class
 * @implements {Service}
 * @description Lớp điều phối chính của quá trình mô phỏng, quản lý việc thực thi workflow.
 */
export class Engine implements Service {
    // Chú thích: Một Map private, ánh xạ từ tên của một runner (chuỗi) tới một thể hiện của 'Runner'.
    private readonly _runners: Map<string, Runner> = new Map();
    // Chú thích: Một hàng đợi private, chứa các 'Entity' ID sẵn sàng để được thực thi.
    private _queue: Entity[] = [];
    // Chú thích: Một Map private, theo dõi các entity đang ở trạng thái PENDING. Dùng 'unknown' cho an toàn kiểu.
    private _pending: Map<Entity, unknown> = new Map();

    /**
     * @name register
     * @method
     * @description Đăng ký một Runner mới với engine.
     * @param {string} name - Tên định danh của runner.
     * @param {Runner} runner - Thể hiện của runner.
     */
    public register(name: string, runner: Runner): void {
        this._runners.set(name, runner);
    }

    /**
     * @name start
     * @method
     * @description Bắt đầu một phiên mô phỏng mới từ đầu.
     * @param {Context} _context - Context của ứng dụng (được thêm tiền tố _ vì chưa dùng trong bản skeleton).
     */
    public start(_context: Context): void {
        this._queue = [];
        this._pending.clear();
        // TODO: Tìm các node bắt đầu thực sự và thêm chúng vào hàng đợi.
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

    // Chú thích: Phương thức private để tìm và thêm các node tiếp theo vào hàng đợi.
    private enqueueNext(_context: Context, _currentEntity: Entity): void {
        // TODO: Triển khai logic duyệt đồ thị phức tạp.
        // Các biến được thêm tiền tố gạch dưới vì chúng sẽ được sử dụng khi logic được triển khai.
        // Lấy Valuable và Linkable để tìm các node tiếp theo.
        console.warn('Engine.enqueueNext() chưa được triển khai.');
    }

    /**
     * @name resume
     * @method
     * @description Tiếp tục thực thi một entity bất đồng bộ đã hoàn thành.
     * @param {Context} context - Context của ứng dụng.
     * @param {Entity} entity - Entity đã hoàn thành tác vụ.
     * @param {unknown} _outcome - Kết quả từ tác vụ (dùng 'unknown' cho an toàn kiểu).
     */
    public resume(context: Context, entity: Entity, _outcome: unknown): void {
        if (!this._pending.has(entity)) {
            return;
        }
        this._pending.delete(entity);
        const stateable = context.get(entity, Stateable);
        if (stateable) {
            // TODO: Xử lý '_outcome' để quyết định SUCCESS hay FAILURE.
            stateable.state = 'success';
        }
        this.enqueueNext(context, entity);
    }
}
