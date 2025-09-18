// Chú thích: File này định nghĩa lớp 'Drawable'.
// 'Drawable' là một component (trait) chứa các dữ liệu cốt lõi, cơ bản nhất
// cần thiết để hệ thống rendering có thể hiển thị một entity lên màn hình.
// Nó không chứa các chi tiết về style (màu sắc, độ dày), mà chỉ chứa các thông tin
// cấu trúc về hình dạng và thứ tự hiển thị.

// Nhập 'Anyable' để đánh dấu đây là một component hợp lệ.
import { Anyable } from '../core/anyable';

/**
 * @name Drawable
 * @class
 * @implements {Anyable}
 * @description Một component chứa dữ liệu cốt lõi cần thiết để hiển thị một entity.
 */
export class Drawable implements Anyable {
    // Chú thích: Một chuỗi định danh hình dạng (ví dụ: 'rectangle', 'circle', 'path').
    // Hệ thống rendering sẽ sử dụng chuỗi này để quyết định hàm vẽ nào sẽ được gọi.
    public shape: string;

    // Chú thích: Một chuỗi ID tham chiếu đến một định nghĩa phong cách ('Style') trong 'Asset Manager'.
    // Điều này cho phép áp dụng theme và các style được định nghĩa trước một cách nhất quán.
    public style: string;

    // Chú thích: Một số nguyên xác định thứ tự xếp chồng (z-index) của entity.
    // Các entity có 'layer' cao hơn sẽ được vẽ lên trên các entity có 'layer' thấp hơn.
    public layer: number;

    /**
     * @constructor
     * @description Hàm khởi tạo của lớp Drawable.
     * @param {string} shape - Tên định danh hình dạng.
     * @param {string} style - ID của style sẽ được sử dụng.
     * @param {number} [layer=0] - Lớp vẽ, mặc định là 0.
     */
    constructor(shape: string, style: string, layer: number = 0) {
        // Gán giá trị cho hình dạng.
        this.shape = shape;
        // Gán giá trị cho ID của style.
        this.style = style;
        // Gán giá trị cho lớp vẽ.
        this.layer = layer;
    } // Kết thúc hàm khởi tạo.
} // Kết thúc lớp Drawable.
