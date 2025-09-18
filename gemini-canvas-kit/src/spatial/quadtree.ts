// Chú thích: File này định nghĩa lớp 'Quadtree', một triển khai cụ thể của giao thức 'Indexable'.
// Quadtree là một cấu trúc dữ liệu dạng cây, được sử dụng để phân chia không gian 2D
// thành các vùng đệ quy, cho phép thực hiện các truy vấn không gian một cách hiệu quả.

// Nhập các thành phần cần thiết từ các module khác.
import { Entity } from '../core/entity';
// Nhập các protocol đã được đổi tên từ file protocol.
import { Indexable, Region } from './protocol';

/**
 * @name intersects
 * @function
 * @description Hàm tiện ích để kiểm tra xem hai vùng hình chữ nhật có giao nhau hay không.
 * @param {Region} a - Vùng thứ nhất.
 * @param {Region} b - Vùng thứ hai.
 * @returns {boolean} - True nếu chúng giao nhau, ngược lại là false.
 */
function intersects(a: Region, b: Region): boolean {
    const noOverlap = b.x > a.x + a.width ||
                      b.x + b.width < a.x ||
                      b.y > a.y + a.height ||
                      b.y + b.height < a.y;
    return !noOverlap;
}

/**
 * @name Quadtree
 * @class
 * @implements {Indexable}
 * @description Một lớp triển khai cấu trúc dữ liệu Quadtree.
 */
export class Quadtree implements Indexable {
    // Hộp giới hạn của Quadtree này.
    private boundary: Region;
    // Sức chứa của một node.
    private capacity: number;
    // Mảng chứa các đối tượng trong node này.
    private entities: { entity: Entity; bounds: Region }[] = [];
    // Cờ báo hiệu node đã được chia nhỏ.
    private divided: boolean = false;

    // Bốn node con.
    private northwest: Quadtree | undefined;
    private northeast: Quadtree | undefined;
    private southwest: Quadtree | undefined;
    private southeast: Quadtree | undefined;

    /**
     * @constructor
     * @param {Region} boundary - Hộp giới hạn của node.
     * @param {number} capacity - Sức chứa của node.
     */
    constructor(boundary: Region, capacity: number) {
        this.boundary = boundary;
        this.capacity = capacity;
    }

    // Phương thức chia node thành 4 node con.
    private subdivide(): void {
        const { x, y, width, height } = this.boundary;
        const hw = width / 2;
        const hh = height / 2;

        this.northwest = new Quadtree({ x: x, y: y, width: hw, height: hh }, this.capacity);
        this.northeast = new Quadtree({ x: x + hw, y: y, width: hw, height: hh }, this.capacity);
        this.southwest = new Quadtree({ x: x, y: y + hh, width: hw, height: hh }, this.capacity);
        this.southeast = new Quadtree({ x: x + hw, y: y + hh, width: hw, height: hh }, this.capacity);

        this.divided = true;

        for (const item of this.entities) {
            this.insert(item.entity, item.bounds);
        }
        this.entities = [];
    }

    /** @inheritdoc */
    public insert(entity: Entity, bounds: Region): void {
        if (!intersects(this.boundary, bounds)) {
            return;
        }

        if (this.entities.length < this.capacity && !this.divided) {
            this.entities.push({ entity, bounds });
            return;
        }

        if (!this.divided) {
            this.subdivide();
        }

        this.northwest!.insert(entity, bounds);
        this.northeast!.insert(entity, bounds);
        this.southwest!.insert(entity, bounds);
        this.southeast!.insert(entity, bounds);
    }

    /** @inheritdoc */
    public query(region: Region): Region[] {
        let found: Entity[] = [];

        if (!intersects(this.boundary, region)) {
            return found;
        }

        for (const item of this.entities) {
            if (intersects(item.bounds, region)) {
                found.push(item.entity);
            }
        }

        if (this.divided) {
            found = found.concat(this.northwest!.query(region));
            found = found.concat(this.northeast!.query(region));
            found = found.concat(this.southwest!.query(region));
            found = found.concat(this.southeast!.query(region));
        }

        return [...new Set(found)];
    }

    /** @inheritdoc */
    public remove(entity: Entity): void {
        this.entities = this.entities.filter(item => item.entity !== entity);

        if (this.divided) {
            this.northwest!.remove(entity);
            this.northeast!.remove(entity);
            this.southwest!.remove(entity);
            this.southeast!.remove(entity);
        }
    }

    /** @inheritdoc */
    public clear(): void {
        this.entities = [];
        this.divided = false;
        this.northwest = undefined;
        this.northeast = undefined;
        this.southwest = undefined;
        this.southeast = undefined;
    }
}
