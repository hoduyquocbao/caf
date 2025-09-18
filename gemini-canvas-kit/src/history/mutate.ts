// Chú thích: File này định nghĩa lớp 'Mutate'.
// 'Mutate' là một commandable cụ thể để thay đổi một thuộc tính trong component 'Dataable'.

// Nhập các thành phần cần thiết.
import { Context, Entity } from '../core';
import { Dataable } from '../components';
import { Json } from '../utilities';
// Nhập protocol đã được đổi tên.
import { Commandable } from './commandable';

/**
 * @name Mutate
 * @class
 * @implements {Commandable}
 * @description Một commandable cụ thể để thay đổi một thuộc tính trong 'Dataable.properties'.
 */
export class Mutate implements Commandable {
    private readonly _entity: Entity;
    private readonly _property: string;
    private readonly _before: Json;
    private readonly _after: Json;

    /**
     * @constructor
     * @param {Entity} entity - ID của entity.
     * @param {string} property - Tên của thuộc tính.
     * @param {Json} before - Giá trị trước khi thay đổi.
     * @param {Json} after - Giá trị sau khi thay đổi.
     */
    constructor(entity: Entity, property: string, before: Json, after: Json) {
        this._entity = entity;
        this._property = property;
        this._before = before;
        this._after = after;
    }

    /**
     * @name apply
     * @method
     * @description Áp dụng sự thay đổi, đặt thuộc tính về giá trị '_after'.
     * @param {Context} context - Context của ứng dụng.
     */
    public apply(context: Context): void {
        const dataable = context.get(this._entity, Dataable);
        if (dataable) {
            dataable.properties[this._property] = this._after;
        }
    }

    /**
     * @name revert
     * @method
     * @description Hoàn tác sự thay đổi, đặt thuộc tính trở lại giá trị '_before'.
     * @param {Context} context - Context của ứng dụng.
     */
    public revert(context: Context): void {
        const dataable = context.get(this._entity, Dataable);
        if (dataable) {
            dataable.properties[this._property] = this._before;
        }
    }
}
