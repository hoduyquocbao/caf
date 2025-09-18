// Chú thích: File này định nghĩa lớp 'Schema'.
// Lớp 'Schema' là nơi chứa toàn bộ định nghĩa về các loại đối tượng ('Definition')
// và các quy tắc ràng buộc kết nối ('Rule') của chúng.
// Nó cung cấp các phương thức để xây dựng schema và quan trọng nhất là phương thức 'validate'
// để kiểm tra xem một trạng thái của 'Context' có tuân thủ schema hay không,
// đảm bảo tính toàn vẹn và đúng đắn về mặt ngữ nghĩa của dữ liệu.

// Nhập các thành phần cần thiết.
import { Context } from '../core/context';     // Nhập 'Context' để sử dụng trong phương thức validate.
import { Definition } from './definition'; // Nhập 'Definition' để lưu trữ.
import { Rule } from './rule';             // Nhập 'Rule' để lưu trữ.
import { Service } from '../services/service'; // Nhập 'Service' để đánh dấu lớp này là một dịch vụ.

/**
 * @name Schema
 * @class
 * @implements {Service}
 * @description Lớp chứa toàn bộ định nghĩa về các loại đối tượng và các quy tắc ràng buộc của chúng.
 * Nó hoạt động như một dịch vụ có thể được quản lý bởi Locator.
 */
export class Schema implements Service {
    // Chú thích: Một Map private và chỉ đọc, ánh xạ từ 'type' của đối tượng tới 'Definition' tương ứng.
    private readonly _definitions: Map<string, Definition> = new Map();

    // Chú thích: Một mảng private và chỉ đọc, chứa tất cả các đối tượng 'Rule' về kết nối.
    private readonly _rules: Rule[] = [];

    /**
     * @name define
     * @method
     * @description Thêm một 'Definition' (định nghĩa loại đối tượng) mới vào schema.
     * @param {Definition} definition - Đối tượng định nghĩa cần thêm.
     */
    public define(definition: Definition): void {
        // Sử dụng 'type' của definition làm key để lưu trữ trong Map.
        this._definitions.set(definition.type, definition);
    } // Kết thúc phương thức define.

    /**
     * @name rule
     * @method
     * @description Thêm một 'Rule' (quy tắc kết nối) mới vào schema.
     * @param {Rule} rule - Đối tượng quy tắc cần thêm.
     */
    public rule(rule: Rule): void {
        // Thêm quy tắc mới vào danh sách các quy tắc.
        this._rules.push(rule);
    } // Kết thúc phương thức rule.

    /**
     * @name validate
     * @method
     * @description Kiểm tra xem trạng thái hiện tại của 'Context' có tuân thủ tất cả các quy tắc trong schema hay không.
     * Đây là một phương thức quan trọng nhưng phức tạp, hiện tại chỉ là một placeholder.
     * @param {Context} context - Context chứa trạng thái của ứng dụng cần kiểm tra.
     * @returns {boolean} - True nếu hợp lệ, false nếu có vi phạm.
     */
    public validate(context: Context): boolean {
        // TODO: Triển khai logic kiểm tra toàn diện.
        // Logic này sẽ bao gồm:
        // 1. Lặp qua tất cả các entity có component 'Dataable'.
        // 2. Với mỗi entity, kiểm tra xem 'type' của nó có tồn tại trong `this._definitions` hay không.
        // 3. Nếu type tồn tại, xác thực các 'properties' của nó dựa trên định nghĩa.
        // 4. Lặp qua tất cả các entity có component 'Linkable'.
        // 5. Với mỗi link, kiểm tra xem kết nối giữa 'source' và 'target' có được phép bởi một quy tắc trong `this._rules` hay không.
        // 6. Kiểm tra các quy tắc về bản số (cardinality).

        // Ghi một cảnh báo ra console để cho biết chức năng này chưa được triển khai đầy đủ.
        console.warn('Schema.validate() is not fully implemented.');
        // Tạm thời luôn trả về true để không chặn các chức năng khác trong quá trình phát triển.
        return true;
    } // Kết thúc phương thức validate.
} // Kết thúc lớp Schema.
