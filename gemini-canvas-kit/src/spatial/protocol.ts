// Chú thích: File này định nghĩa các giao thức (protocol/interface) cốt lõi cho module 'spatial'.
// Module này chứa các cấu trúc dữ liệu và thuật toán để tối ưu hóa các truy vấn không gian,
// một yêu cầu thiết yếu cho các ứng dụng đồ họa có hiệu suất cao.

// Nhập kiểu 'Entity' từ module 'core' để sử dụng làm định danh.
import { Entity } from '../core/entity';

/**
 * @name Rectangle
 * @interface
 * @description Định nghĩa một hình chữ nhật trong không gian 2D.
 * Nó được sử dụng để đại diện cho cả vùng truy vấn (query region) và hộp giới hạn (bounding box) của các đối tượng.
 */
export interface Rectangle {
    // Chú thích: Tọa độ x của góc trên bên trái của hình chữ nhật.
    x: number;
    // Chú thích: Tọa độ y của góc trên bên trái của hình chữ nhật.
    y: number;
    // Chú thích: Chiều rộng của hình chữ nhật.
    width: number;
    // Chú thích: Chiều cao của hình chữ nhật.
    height: number;
}

/**
 * @name Index
 * @interface
 * @description Một giao thức (Protocol) định nghĩa giao diện chung cho một cấu trúc dữ liệu chỉ mục không gian.
 * Nó trừu tượng hóa cách thức lưu trữ và truy vấn, cho phép thay thế các thuật toán khác nhau
 * (ví dụ: Quadtree, R-tree) mà không ảnh hưởng đến các system sử dụng nó.
 */
export interface Index {
    /**
     * @name insert
     * @method
     * @description Thêm một 'entity' và hộp giới hạn ('bounds') của nó vào trong chỉ mục.
     * @param {Entity} entity - ID của entity cần thêm.
     * @param {Rectangle} bounds - Hộp giới hạn của entity.
     */
    insert(entity: Entity, bounds: Rectangle): void;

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
     * @param {Rectangle} region - Vùng hình chữ nhật cần truy vấn.
     * @returns {Entity[]} - Một mảng chứa các ID của các entity nằm trong vùng truy vấn.
     */
    query(region: Rectangle): Entity[];

    /**
     * @name clear
     * @method
     * @description Xóa tất cả các entity khỏi chỉ mục, đặt lại cấu trúc dữ liệu về trạng thái trống.
     */
    clear(): void;
}
