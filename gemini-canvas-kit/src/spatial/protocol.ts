// Chú thích: File này định nghĩa các giao thức (protocol/interface) cốt lõi cho module 'spatial'.
// Module này chứa các cấu trúc dữ liệu và thuật toán để tối ưu hóa các truy vấn không gian.

// Nhập kiểu 'Entity' từ module 'core' để sử dụng làm định danh.
import { Entity } from '../core/entity';

/**
 * @name Region
 * @interface
 * @description Định nghĩa một vùng hình chữ nhật trong không gian 2D.
 * Nó được sử dụng để đại diện cho cả vùng truy vấn và hộp giới hạn của các đối tượng.
 * Tên 'Region' được chọn để tránh nhầm lẫn với các hình dạng (shape) cụ thể.
 */
export interface Region {
    // Chú thích: Tọa độ x của góc trên bên trái của vùng.
    x: number;
    // Chú thích: Tọa độ y của góc trên bên trái của vùng.
    y: number;
    // Chú thích: Chiều rộng của vùng.
    width: number;
    // Chú thích: Chiều cao của vùng.
    height: number;
}

/**
 * @name Indexable
 * @interface
 * @description Một giao thức (Protocol) định nghĩa giao diện chung cho một cấu trúc dữ liệu chỉ mục không gian.
 * Tên 'Indexable' tuân thủ quy tắc hậu tố '-able' cho các protocol.
 */
export interface Indexable {
    /**
     * @name insert
     * @method
     * @description Thêm một 'entity' và hộp giới hạn ('bounds') của nó vào trong chỉ mục.
     * @param {Entity} entity - ID của entity cần thêm.
     * @param {Region} bounds - Hộp giới hạn của entity.
     */
    insert(entity: Entity, bounds: Region): void;

    /**
     * @name remove
     * @method
     * @description Xóa một 'entity' khỏi chỉ mục.
     * @param {Entity} entity - ID của entity cần xóa.
     */
    remove(entity: Entity): void;

    /**
     * @name query
     * @method
     * @description Truy vấn tất cả các 'entity' có hộp giới hạn giao với một vùng ('region') cho trước.
     * @param {Region} region - Vùng hình chữ nhật cần truy vấn.
     * @returns {Entity[]} - Một mảng chứa các ID của các entity nằm trong vùng truy vấn.
     */
    query(region: Region): Entity[];

    /**
     * @name clear
     * @method
     * @description Xóa tất cả các entity khỏi chỉ mục, đặt lại cấu trúc dữ liệu về trạng thái trống.
     */
    clear(): void;
}
