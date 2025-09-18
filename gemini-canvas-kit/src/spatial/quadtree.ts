// Chú thích: File này định nghĩa lớp 'Quadtree', một triển khai cụ thể của giao thức 'Index'.
// Quadtree là một cấu trúc dữ liệu dạng cây, được sử dụng để phân chia không gian 2D
// thành các vùng đệ quy, cho phép thực hiện các truy vấn không gian một cách hiệu quả.

// Nhập các thành phần cần thiết từ các module khác.
import { Entity } from '../core/entity'; // Nhập 'Entity' để định danh đối tượng.
import { Index, Rectangle } from './index'; // Nhập giao thức 'Index' và interface 'Rectangle'.

/**
 * @name intersects
 * @function
 * @description Hàm tiện ích để kiểm tra xem hai hình chữ nhật có giao nhau hay không.
 * Đây là một hàm độc lập vì 'Rectangle' là một interface và không thể có phương thức riêng.
 * @param {Rectangle} a - Hình chữ nhật thứ nhất.
 * @param {Rectangle} b - Hình chữ nhật thứ hai.
 * @returns {boolean} - True nếu chúng giao nhau, ngược lại là false.
 */
function intersects(a: Rectangle, b: Rectangle): boolean {
    // Logic kiểm tra không giao nhau: một hình nằm hoàn toàn bên trái, phải, trên, hoặc dưới hình kia.
    const noOverlap = b.x > a.x + a.width ||  // b nằm hoàn toàn bên phải a
                      b.x + b.width < a.x ||   // b nằm hoàn toàn bên trái a
                      b.y > a.y + a.height || // b nằm hoàn toàn bên dưới a
                      b.y + b.height < a.y;    // b nằm hoàn toàn bên trên a
    // Nếu không có trường hợp "không giao nhau" nào đúng, thì chúng phải giao nhau.
    return !noOverlap;
}

/**
 * @name Quadtree
 * @class
 * @implements {Index}
 * @description Một lớp triển khai cấu trúc dữ liệu Quadtree để quản lý và truy vấn các đối tượng trong không gian 2D.
 */
export class Quadtree implements Index {
    // Chú thích: Hộp giới hạn hình chữ nhật xác định không gian mà Quadtree này quản lý.
    private boundary: Rectangle;
    // Chú thích: Số lượng đối tượng tối đa mà một node có thể chứa trước khi nó phải phân chia.
    private capacity: number;
    // Chú thích: Một mảng chứa các entity và hộp giới hạn của chúng được lưu trữ trong node này.
    private entities: { entity: Entity; bounds: Rectangle }[] = [];
    // Chú thích: Cờ boolean cho biết node này đã được phân chia thành 4 node con hay chưa.
    private divided: boolean = false;

    // Chú thích: Bốn node con, đại diện cho 4 góc phần tư.
    private northwest: Quadtree | undefined;
    private northeast: Quadtree | undefined;
    private southwest: Quadtree | undefined;
    private southeast: Quadtree | undefined;

    /**
     * @constructor
     * @param {Rectangle} boundary - Hộp giới hạn của node quadtree này.
     * @param {number} capacity - Số lượng entity tối đa mà node có thể chứa.
     */
    constructor(boundary: Rectangle, capacity: number) {
        this.boundary = boundary;
        this.capacity = capacity;
    }

    // Chú thích: Phương thức private để phân chia node hiện tại thành 4 node con.
    private subdivide(): void {
        const { x, y, width, height } = this.boundary;
        const hw = width / 2;
        const hh = height / 2;

        // Tạo và khởi tạo 4 node con với các hộp giới hạn tương ứng.
        this.northwest = new Quadtree({ x: x, y: y, width: hw, height: hh }, this.capacity);
        this.northeast = new Quadtree({ x: x + hw, y: y, width: hw, height: hh }, this.capacity);
        this.southwest = new Quadtree({ x: x, y: y + hh, width: hw, height: hh }, this.capacity);
        this.southeast = new Quadtree({ x: x + hw, y: y + hh, width: hw, height: hh }, this.capacity);

        // Đánh dấu node đã được phân chia.
        this.divided = true;

        // Chuyển các entity hiện có của node này xuống các node con phù hợp.
        for (const item of this.entities) {
            this.insert(item.entity, item.bounds);
        }
        // Xóa danh sách entity của node này.
        this.entities = [];
    }

    /** @inheritdoc */
    public insert(entity: Entity, bounds: Rectangle): void {
        // Nếu hộp giới hạn của entity không giao với ranh giới của node này, bỏ qua.
        if (!intersects(this.boundary, bounds)) {
            return;
        }

        // Nếu node này chưa đầy và chưa được phân chia, thêm entity vào đây.
        if (this.entities.length < this.capacity && !this.divided) {
            this.entities.push({ entity, bounds });
            return;
        }

        // Nếu node chưa được phân chia (nhưng đã đầy), thì tiến hành phân chia.
        if (!this.divided) {
            this.subdivide();
        }

        // Sau khi phân chia, chèn entity vào các node con (nó sẽ chỉ được thêm vào các node con có giao nhau).
        this.northwest!.insert(entity, bounds);
        this.northeast!.insert(entity, bounds);
        this.southwest!.insert(entity, bounds);
        this.southeast!.insert(entity, bounds);
    }

    /** @inheritdoc */
    public query(region: Rectangle): Entity[] {
        let found: Entity[] = [];

        // Nếu vùng truy vấn không giao với ranh giới của node này, không cần tìm kiếm thêm.
        if (!intersects(this.boundary, region)) {
            return found;
        }

        // Kiểm tra các entity trong node hiện tại.
        for (const item of this.entities) {
            if (intersects(item.bounds, region)) {
                found.push(item.entity);
            }
        }

        // Nếu node này đã được phân chia, tiếp tục truy vấn xuống các node con.
        if (this.divided) {
            found = found.concat(this.northwest!.query(region));
            found = found.concat(this.northeast!.query(region));
            found = found.concat(this.southwest!.query(region));
            found = found.concat(this.southeast!.query(region));
        }

        // Trả về danh sách các entity đã tìm thấy (loại bỏ trùng lặp nếu có).
        return [...new Set(found)];
    }

    /** @inheritdoc */
    public remove(entity: Entity): void {
        // Lọc ra entity cần xóa khỏi danh sách của node hiện tại.
        this.entities = this.entities.filter(item => item.entity !== entity);

        // Nếu node đã được phân chia, tiếp tục xóa entity khỏi các node con.
        if (this.divided) {
            this.northwest!.remove(entity);
            this.northeast!.remove(entity);
            this.southwest!.remove(entity);
            this.southeast!.remove(entity);
        }
    }

    /** @inheritdoc */
    public clear(): void {
        // Xóa danh sách entity của node hiện tại.
        this.entities = [];
        // Đặt lại trạng thái chưa phân chia.
        this.divided = false;
        // Xóa các node con.
        this.northwest = undefined;
        this.northeast = undefined;
        this.southwest = undefined;
        this.southeast = undefined;
    }
}
