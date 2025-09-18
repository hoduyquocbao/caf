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
    // Chú thích: Một Map private, theo dõi các entity đang ở trạng thái PENDING (chờ một tác vụ bất đồng bộ hoàn thành).
    private _pending: Map<Entity, any> = new Map();

    /**
     * @name register
     * @method
     * @description Đăng ký một Runner mới với engine.
     * @param {string} name - Tên định danh của runner (phải khớp với giá trị trong Executableable.runner).
     * @param {Runner} runner - Thể hiện của runner.
     */
    public register(name: string, runner: Runner): void {
        this._runners.set(name, runner);
    }

    /**
     * @name start
     * @method
     * @description Bắt đầu một phiên mô phỏng mới từ đầu.
     * @param {Context} context - Context của ứng dụng.
     */
    public start(context: Context): void {
        this._queue = [];
        this._pending.clear();
        // TODO: Tìm các node bắt đầu thực sự (ví dụ: các node không có kết nối đầu vào) và thêm chúng vào hàng đợi.
        // Tạm thời, chúng ta có thể thêm một node cụ thể để test.
    }

    /**
     * @name step
     * @method
     * @description Thực hiện một bước trong quá trình mô phỏng: lấy một entity từ hàng đợi và thực thi nó.
     * @param {Context} context - Context của ứng dụng.
     */
    public step(context: Context): void {
        // Nếu không có gì trong hàng đợi, không làm gì cả.
        if (this._queue.length === 0) {
            return;
        }

        // Lấy entity đầu tiên ra khỏi hàng đợi.
        const entity = this._queue.shift()!;
        // Lấy các component cần thiết từ entity.
        const executable = context.get(entity, Executableable);
        const stateable = context.get(entity, Stateable);

        // Nếu entity không thể thực thi hoặc không có trạng thái, bỏ qua.
        if (!executable || !stateable) {
            return;
        }

        // Tìm runner tương ứng.
        const runner = this._runners.get(executable.runner);
        // Nếu không tìm thấy runner, báo lỗi.
        if (!runner) {
            stateable.state = 'failed';
            stateable.error = `Runner "${executable.runner}" không tồn tại.`;
            return;
        }

        // Thực thi và cập nhật trạng thái.
        stateable.state = 'running';
        const status = runner.execute(context, entity);
        stateable.state = status.toString().toLowerCase();

        // Nếu thành công, tìm các node tiếp theo để thêm vào hàng đợi.
        if (status === Status.SUCCESS) {
            this.enqueueNext(context, entity);
        } else if (status === Status.PENDING) {
            // Nếu đang chờ, thêm vào danh sách pending.
            this._pending.set(entity, {});
        }
    }

    // Chú thích: Phương thức private để tìm và thêm các node tiếp theo vào hàng đợi.
    private enqueueNext(context: Context, currentEntity: Entity): void {
        // TODO: Triển khai logic duyệt đồ thị phức tạp.
        // 1. Lấy Valuable.outputs từ currentEntity.
        // 2. Tìm tất cả các entity Linkable có source là currentEntity.
        // 3. Với mỗi link, lấy target entity.
        // 4. Lấy Valuable.inputs của target entity và cập nhật chúng với outputs từ source.
        // 5. Thêm target entity vào hàng đợi _queue.
        console.warn('Engine.enqueueNext() chưa được triển khai.');
    }

    /**
     * @name resume
     * @method
     * @description Tiếp tục thực thi một entity bất đồng bộ đã hoàn thành.
     * @param {Context} context - Context của ứng dụng.
     * @param {Entity} entity - Entity đã hoàn thành tác vụ bất đồng bộ.
     * @param {any} outcome - Kết quả từ tác vụ bất đồng bộ.
     */
    public resume(context: Context, entity: Entity, outcome: any): void {
        // Nếu entity không có trong danh sách pending, bỏ qua.
        if (!this._pending.has(entity)) {
            return;
        }
        // Xóa entity khỏi danh sách pending.
        this._pending.delete(entity);
        // Lấy component trạng thái.
        const stateable = context.get(entity, Stateable);
        if (stateable) {
            // TODO: Xử lý 'outcome' để quyết định SUCCESS hay FAILURE.
            stateable.state = 'success';
        }
        // Tìm các node tiếp theo để thực thi.
        this.enqueueNext(context, entity);
    }
}
