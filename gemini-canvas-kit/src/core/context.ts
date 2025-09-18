// Chú thích: File này định nghĩa lớp `Context`, trái tim của kiến trúc Entity-Component-System (ECS).
// Lớp này hoạt động như một cơ sở dữ liệu trong bộ nhớ, quản lý toàn bộ trạng thái của ứng dụng.
// Nó chịu trách nhiệm tạo và hủy các 'Entity', cũng như thêm, xóa, và truy vấn các 'Component' (dữ liệu) được liên kết với chúng.

// Nhập các định nghĩa cần thiết từ các file khác trong cùng module.
import { Entity } from './entity'; // Nhập kiểu 'Entity' để sử dụng làm định danh.
import { Anyable } from './anyable'; // Nhập 'Anyable' để sử dụng làm ràng buộc cho các component.

// Chú thích: Định nghĩa một bí danh kiểu (TypeAlias) cho hàm khởi tạo của một component.
// Điều này cho phép chúng ta truyền chính lớp của component (chứ không phải một thể hiện) vào các phương thức như 'get', 'remove', 'has', 'view'.
// Kiểu này đại diện cho bất kỳ lớp nào kế thừa từ 'Anyable' và có một hàm khởi tạo.
type Constructor<T extends Anyable> = new (...args: any[]) => T;

/**
 * @name Context
 * @class
 * @description Lớp trung tâm của kiến trúc ECS, quản lý trạng thái của tất cả các entity và component.
 * Nó cung cấp một API để thao tác với trạng thái ứng dụng một cách có cấu trúc và hiệu quả.
 */
export class Context {
    // Chú thích: Một thuộc tính private, kiểu Set, để lưu trữ tất cả các ID của 'Entity' đang tồn tại.
    // Sử dụng Set đảm bảo mỗi ID là duy nhất và cung cấp hiệu suất truy vấn O(1) để kiểm tra sự tồn tại.
    private _entities: Set<Entity> = new Set();

    // Chú thích: Một thuộc tính private, là một cấu trúc Map hai cấp.
    // Cấp một: key là hàm khởi tạo của component (ví dụ: lớp Positionable), value là một Map khác.
    // Cấp hai: key là 'Entity' ID, value là một thể hiện (instance) cụ thể của component đó.
    // Cấu trúc này được tối ưu hóa cho việc truy vấn nhanh các component theo cả loại và entity.
    private _components: Map<Constructor<any>, Map<Entity, any>> = new Map();

    // Chú thích: Một thuộc tính private, là một bộ đếm số nguyên chỉ tăng.
    // Nó đảm bảo rằng mỗi 'Entity' được tạo ra sẽ nhận một ID hoàn toàn mới và không bao giờ được tái sử dụng.
    private _counter: number = 0;

    /**
     * @name entity
     * @method
     * @description Tạo ra một 'Entity' mới với một ID duy nhất.
     * @returns {Entity} - Trả về ID của entity vừa được tạo.
     */
    public entity(): Entity {
        // Lấy một ID mới từ bộ đếm.
        const entity: Entity = this._counter++;
        // Thêm ID này vào tập hợp các entity đang tồn tại.
        this._entities.add(entity);
        // Trả về ID vừa tạo.
        return entity;
    } // Kết thúc phương thức entity.

    /**
     * @name destroy
     * @method
     * @description Xóa bỏ hoàn toàn một 'entity' và tất cả các component liên quan của nó.
     * @param {Entity} entity - ID của entity cần xóa.
     */
    public destroy(entity: Entity): void {
        // Xóa entity khỏi tập hợp các entity đang tồn tại.
        this._entities.delete(entity);
        // Lặp qua tất cả các kho lưu trữ component (mỗi kho cho một loại component).
        this._components.forEach(components => {
            // Xóa bất kỳ component nào được liên kết với entity này.
            components.delete(entity);
        });
    } // Kết thúc phương thức destroy.

    /**
     * @name add
     * @method
     * @template T - Một kiểu bất kỳ kế thừa từ 'Anyable'.
     * @description Gắn một thể hiện của 'component' vào một 'entity' cụ thể.
     * Nếu entity đã có một component cùng loại, nó sẽ được ghi đè.
     * @param {Entity} entity - ID của entity để gắn component vào.
     * @param {T} component - Thể hiện của component cần gắn.
     */
    public add<T extends Anyable>(entity: Entity, component: T): void {
        // Lấy hàm khởi tạo (lớp) của component.
        const kind = component.constructor as Constructor<T>;
        // Kiểm tra xem đã có kho lưu trữ cho loại component này chưa.
        if (!this._components.has(kind)) {
            // Nếu chưa có, tạo một kho lưu trữ mới (một Map mới).
            this._components.set(kind, new Map());
        }
        // Lấy kho lưu trữ cho loại component này và đặt (hoặc ghi đè) component cho entity được chỉ định.
        this._components.get(kind)!.set(entity, component);
    } // Kết thúc phương thức add.

    /**
     * @name remove
     * @method
     * @template T - Một kiểu bất kỳ kế thừa từ 'Anyable'.
     * @description Gỡ bỏ một 'component' của một loại ('kind') nhất định khỏi một 'entity'.
     * @param {Entity} entity - ID của entity cần gỡ bỏ component.
     * @param {Constructor<T>} kind - Lớp (hàm khởi tạo) của component cần gỡ bỏ.
     */
    public remove<T extends Anyable>(entity: Entity, kind: Constructor<T>): void {
        // Lấy kho lưu trữ cho loại component được chỉ định.
        const components = this._components.get(kind);
        // Nếu kho lưu trữ này tồn tại,
        if (components) {
            // thì xóa component được liên kết với entity.
            components.delete(entity);
        }
    } // Kết thúc phương thức remove.

    /**
     * @name get
     * @method
     * @template T - Một kiểu bất kỳ kế thừa từ 'Anyable'.
     * @description Truy xuất một thể hiện của 'component' thuộc loại ('kind') được chỉ định từ một 'entity'.
     * @param {Entity} entity - ID của entity cần truy xuất component.
     * @param {Constructor<T>} kind - Lớp (hàm khởi tạo) của component cần truy xuất.
     * @returns {T | undefined} - Trả về thể hiện của component nếu tồn tại, ngược lại trả về 'undefined'.
     */
    public get<T extends Anyable>(entity: Entity, kind: Constructor<T>): T | undefined {
        // Lấy kho lưu trữ cho loại component được chỉ định.
        const components = this._components.get(kind);
        // Nếu kho lưu trữ tồn tại,
        if (components) {
            // thì trả về component được liên kết với entity (ép kiểu về T).
            return components.get(entity) as T | undefined;
        }
        // Nếu không, trả về undefined.
        return undefined;
    } // Kết thúc phương thức get.

    /**
     * @name has
     * @method
     * @template T - Một kiểu bất kỳ kế thừa từ 'Anyable'.
     * @description Kiểm tra sự tồn tại của một loại component ('kind') trên một 'entity'.
     * @param {Entity} entity - ID của entity cần kiểm tra.
     * @param {Constructor<T>} kind - Lớp (hàm khởi tạo) của component cần kiểm tra.
     * @returns {boolean} - Trả về 'true' nếu có, 'false' nếu không.
     */
    public has<T extends Anyable>(entity: Entity, kind: Constructor<T>): boolean {
        // Lấy kho lưu trữ cho loại component được chỉ định.
        const components = this._components.get(kind);
        // Trả về kết quả kiểm tra xem kho có tồn tại và có chứa entity hay không.
        return components ? components.has(entity) : false;
    } // Kết thúc phương thức has.

    /**
     * @name view
     * @method
     * @template T - Một kiểu bất kỳ kế thừa từ 'Anyable'.
     * @description Truy vấn và trả về một đối tượng có thể lặp (Iterable) chứa các 'Entity' ID mà sở hữu *đồng thời tất cả* các loại component được yêu cầu.
     * @param {...Constructor<T>[]} kinds - Một danh sách các lớp (hàm khởi tạo) của các component cần truy vấn.
     * @returns {Iterable<Entity>} - Một đối tượng có thể lặp chứa các entity ID thỏa mãn điều kiện.
     */
    public *view<T extends Anyable>(...kinds: Constructor<T>[]): Iterable<Entity> {
        // Nếu không có loại component nào được yêu cầu, không có gì để làm.
        if (kinds.length === 0) {
            // Dừng vòng lặp ngay lập tức.
            return;
        }

        // Tìm kho component có kích thước nhỏ nhất để tối ưu hóa việc lặp.
        // Biến để lưu trữ kho nhỏ nhất tìm thấy.
        let smallest: Map<Entity, any> | undefined = undefined;
        // Lặp qua các loại component được yêu cầu.
        for (const kind of kinds) {
            // Lấy kho component tương ứng.
            const components = this._components.get(kind);
            // Nếu một trong các kho không tồn tại, có nghĩa là không có entity nào có loại component này.
            if (!components) {
                // Do đó, kết quả của phép giao là rỗng, dừng vòng lặp ngay.
                return;
            }
            // Nếu chưa tìm thấy kho nhỏ nhất, hoặc kho hiện tại nhỏ hơn kho nhỏ nhất đã tìm thấy,
            if (!smallest || components.size < smallest.size) {
                // thì cập nhật kho nhỏ nhất.
                smallest = components;
            }
        }

        // Nếu đã tìm thấy một kho nhỏ nhất (nghĩa là tất cả các loại component đều có ít nhất một thể hiện),
        if (smallest) {
            // thì lặp qua các entity trong kho nhỏ nhất đó.
            for (const entity of smallest.keys()) {
                // Giả định rằng entity này có tất cả các component được yêu cầu.
                let has = true;
                // Lặp lại qua các loại component để xác minh.
                for (const kind of kinds) {
                    // Nếu kho của một loại component không có entity này,
                    if (!this._components.get(kind)?.has(entity)) {
                        // thì đánh dấu là không có và thoát khỏi vòng lặp kiểm tra.
                        has = false;
                        break;
                    }
                }
                // Nếu sau khi kiểm tra, entity vẫn được xác định là có tất cả component,
                if (has) {
                    // thì trả về (yield) entity này.
                    yield entity;
                }
            }
        }
    } // Kết thúc phương thức view.
} // Kết thúc lớp Context.
