// Chú thích: File này định nghĩa lớp 'Manager' cho module 'persistence'.
// Lớp này quản lý các 'Adaptable' (adapter) lưu trữ khác nhau.

// Nhập các thành phần cần thiết.
import { Servicable } from '../services'; // Nhập protocol đã được đổi tên
import { Adaptable } from './adaptable';
import { Snapshot } from './snapshot';
import { Workspace } from '../workspace/workspace';
import { Context } from '../core';
import { Viewport } from '../rendering';
import { Schema } from '../schema';

/**
 * @name Manager
 * @class
 * @implements {Servicable}
 * @description Lớp quản lý các 'Adaptable' và điều phối các hoạt động lưu/tải.
 */
export class Manager implements Servicable {
    private readonly _adapters: Map<string, Adaptable> = new Map();

    /**
     * @name register
     * @method
     * @description Đăng ký một adapter mới với manager.
     * @param {string} format - Tên định danh cho định dạng.
     * @param {Adaptable} adapter - Thể hiện của adapter cần đăng ký.
     */
    public register(format: string, adapter: Adaptable): void {
        this._adapters.set(format, adapter);
    }

    /**
     * @name save
     * @method
     * @description Lưu trạng thái hiện tại của workspace.
     * @param {Workspace} workspace - Workspace chứa trạng thái cần lưu.
     * @param {string} path - Định danh nơi lưu.
     * @param {string} format - Định dạng cần sử dụng.
     */
    public async save(workspace: Workspace, path: string, format: string): Promise<void> {
        const adapter = this._adapters.get(format);
        if (!adapter) {
            throw new Error(`Adapter cho định dạng "${format}" không được tìm thấy.`);
        }

        const _context = workspace.services.resolve(Context)!;
        const viewport = workspace.services.resolve(Viewport)!;
        const _schema = workspace.services.resolve(Schema)!;

        const contextJson = {};
        const viewportJson = { transform: viewport.transform };
        const schemaJson = {};

        const snapshot = new Snapshot(contextJson, viewportJson, schemaJson);
        await adapter.save(snapshot, path);
    }

    /**
     * @name load
     * @method
     * @description Tải trạng thái cho workspace.
     * @param {Workspace} workspace - Workspace để áp dụng trạng thái đã tải.
     * @param {string} path - Định danh nơi cần tải.
     * @param {string} format - Định dạng cần sử dụng.
     */
    public async load(workspace: Workspace, path: string, format: string): Promise<void> {
        const adapter = this._adapters.get(format);
        if (!adapter) {
            throw new Error(`Adapter cho định dạng "${format}" không được tìm thấy.`);
        }

        const snapshot = await adapter.load(path);

        const _context = workspace.services.resolve(Context)!;
        const _viewport = workspace.services.resolve(Viewport)!;
        const _schema = workspace.services.resolve(Schema)!;
        const _snapshot = snapshot;
    }
}
