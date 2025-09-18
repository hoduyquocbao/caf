// Chú thích: File này định nghĩa lớp `Context`, trái tim của kiến trúc Entity-Component-System (ECS).
// Lớp này hoạt động như một cơ sở dữ liệu trong bộ nhớ, quản lý toàn bộ trạng thái của ứng dụng.
// Nó chịu trách nhiệm tạo và hủy các 'Entity', cũng như thêm, xóa, và truy vấn các 'Component' (dữ liệu) được liên kết với chúng.

// Nhập các định nghĩa cần thiết từ các file khác trong cùng module.
import { Entity } from './entity'; // Nhập kiểu 'Entity' để sử dụng làm định danh.
import { Anyable } from './anyable'; // Nhập 'Anyable' để sử dụng làm ràng buộc cho các component.

// Chú thích: Định nghĩa một bí danh kiểu (TypeAlias) cho hàm khởi tạo của một component.
// Sử dụng 'unknown[]' thay vì 'any[]' để tăng cường an toàn kiểu.
type Constructor<T extends Anyable> = new (...args: unknown[]) => T;

/**
 * @name Context
 * @class
 * @description Lớp trung tâm của kiến trúc ECS, quản lý trạng thái của tất cả các entity và component.
 */
export class Context {
    // Chú thích: Một thuộc tính private, kiểu Set, để lưu trữ tất cả các ID của 'Entity' đang tồn tại.
    private _entities: Set<Entity> = new Set();

    // Chú thích: Một thuộc tính private, là một cấu trúc Map hai cấp.
    // Kiểu được làm chặt chẽ hơn bằng cách sử dụng `Anyable` thay vì `any`.
    private _components: Map<Constructor<Anyable>, Map<Entity, Anyable>> = new Map();

    // Chú thích: Một thuộc tính private, là một bộ đếm số nguyên chỉ tăng.
    private _counter: number = 0;

    /**
     * @name entity
     * @method
     * @description Tạo ra một 'Entity' mới với một ID duy nhất.
     * @returns {Entity} - Trả về ID của entity vừa được tạo.
     */
    public entity(): Entity {
        const entity: Entity = this._counter++;
        this._entities.add(entity);
        return entity;
    }

    /**
     * @name destroy
     * @method
     * @description Xóa bỏ hoàn toàn một 'entity' và tất cả các component liên quan của nó.
     * @param {Entity} entity - ID của entity cần xóa.
     */
    public destroy(entity: Entity): void {
        this._entities.delete(entity);
        this._components.forEach(components => {
            components.delete(entity);
        });
    }

    /**
     * @name add
     * @method
     * @description Gắn một thể hiện của 'component' vào một 'entity' cụ thể.
     * @param {Entity} entity - ID của entity để gắn component vào.
     * @param {Anyable} component - Thể hiện của component cần gắn.
     */
    public add(entity: Entity, component: Anyable): void {
        const kind = component.constructor as Constructor<Anyable>;
        if (!this._components.has(kind)) {
            this._components.set(kind, new Map());
        }
        this._components.get(kind)!.set(entity, component);
    }

    /**
     * @name remove
     * @method
     * @description Gỡ bỏ một 'component' của một loại ('kind') nhất định khỏi một 'entity'.
     * @param {Entity} entity - ID của entity cần gỡ bỏ component.
     * @param {Constructor<T>} kind - Lớp (hàm khởi tạo) của component cần gỡ bỏ.
     */
    public remove<T extends Anyable>(entity: Entity, kind: Constructor<T>): void {
        const components = this._components.get(kind);
        if (components) {
            components.delete(entity);
        }
    }

    /**
     * @name get
     * @method
     * @description Truy xuất một thể hiện của 'component' thuộc loại ('kind') được chỉ định từ một 'entity'.
     * @param {Entity} entity - ID của entity cần truy xuất component.
     * @param {Constructor<T>} kind - Lớp (hàm khởi tạo) của component cần truy xuất.
     * @returns {T | undefined} - Trả về thể hiện của component nếu tồn tại, ngược lại trả về 'undefined'.
     */
    public get<T extends Anyable>(entity: Entity, kind: Constructor<T>): T | undefined {
        const components = this._components.get(kind);
        if (components) {
            return components.get(entity) as T | undefined;
        }
        return undefined;
    }

    /**
     * @name has
     * @method
     * @description Kiểm tra sự tồn tại của một loại component ('kind') trên một 'entity'.
     * @param {Entity} entity - ID của entity cần kiểm tra.
     * @param {Constructor<T>} kind - Lớp (hàm khởi tạo) của component cần kiểm tra.
     * @returns {boolean} - Trả về 'true' nếu có, 'false' nếu không.
     */
    public has<T extends Anyable>(entity: Entity, kind: Constructor<T>): boolean {
        const components = this._components.get(kind);
        return components ? components.has(entity) : false;
    }

    /**
     * @name view
     * @method
     * @description Truy vấn và trả về các 'Entity' ID mà sở hữu *đồng thời tất cả* các loại component được yêu cầu.
     * @param {...Constructor<Anyable>[]} kinds - Danh sách các lớp của các component cần truy vấn.
     * @returns {Iterable<Entity>} - Một đối tượng có thể lặp chứa các entity ID thỏa mãn điều kiện.
     */
    public *view(...kinds: Constructor<Anyable>[]): Iterable<Entity> {
        if (kinds.length === 0) {
            return;
        }

        let smallest: Map<Entity, any> | undefined = undefined;
        for (const kind of kinds) {
            const components = this._components.get(kind);
            if (!components) {
                return;
            }
            if (!smallest || components.size < smallest.size) {
                smallest = components;
            }
        }

        if (smallest) {
            for (const entity of smallest.keys()) {
                let has = true;
                for (const kind of kinds) {
                    if (!this._components.get(kind)?.has(entity)) {
                        has = false;
                        break;
                    }
                }
                if (has) {
                    yield entity;
                }
            }
        }
    }
}
