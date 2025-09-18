// Chú thích: File này định nghĩa lớp 'Schema'.
// Lớp 'Schema' là nơi chứa toàn bộ định nghĩa về các loại đối tượng ('Definition')
// và các quy tắc ràng buộc kết nối ('Rule') của chúng.

// Nhập các thành phần cần thiết.
import { Context } from '../core/context';
import { Definition } from './definition';
import { Rule } from './rule';
import { Servicable } from '../services'; // Nhập protocol đã được đổi tên.

/**
 * @name Schema
 * @class
 * @implements {Servicable}
 * @description Lớp chứa toàn bộ định nghĩa về các loại đối tượng và các quy tắc ràng buộc của chúng.
 */
export class Schema implements Servicable {
    private readonly _definitions: Map<string, Definition> = new Map();
    private readonly _rules: Rule[] = [];

    /**
     * @name define
     * @method
     * @description Thêm một 'Definition' mới vào schema.
     * @param {Definition} definition - Đối tượng định nghĩa cần thêm.
     */
    public define(definition: Definition): void {
        this._definitions.set(definition.type, definition);
    }

    /**
     * @name rule
     * @method
     * @description Thêm một 'Rule' mới vào schema.
     * @param {Rule} rule - Đối tượng quy tắc cần thêm.
     */
    public rule(rule: Rule): void {
        this._rules.push(rule);
    }

    /**
     * @name validate
     * @method
     * @description Kiểm tra xem trạng thái hiện tại của 'Context' có tuân thủ schema hay không.
     * @param {Context} _context - Context chứa trạng thái cần kiểm tra.
     * @returns {boolean} - True nếu hợp lệ, false nếu có vi phạm.
     */
    public validate(_context: Context): boolean {
        // TODO: Triển khai logic kiểm tra toàn diện.
        console.warn('Schema.validate() is not fully implemented.');
        return true;
    }
}
