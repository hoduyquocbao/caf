// Chú thích: File này định nghĩa lớp 'Manager' cho module 'persistence'.
// Lớp này quản lý các 'Adapter' lưu trữ khác nhau và điều phối các hoạt động
// lưu và tải. Nó đóng vai trò là mặt tiền (facade) cho hệ thống persistence,
// trừu tượng hóa sự phức tạp của việc serialization, deserialization và
// tương tác với các cơ chế lưu trữ cụ thể.

// Nhập các thành phần cần thiết.
import { Service } from '../services';
import { Adapter } from './adapter';
import { Snapshot } from './snapshot';
import { Workspace } from '../workspace/workspace';
import { Context } from '../core';
import { Viewport } from '../rendering';
import { Schema } from '../schema';

/**
 * @name Manager
 * @class
 * @implements {Service}
 * @description Lớp quản lý các 'Adapter' và điều phối các hoạt động lưu/tải.
 */
export class Manager implements Service {
    // Chú thích: Một Map private, ánh xạ từ một định danh định dạng tới một 'Adapter' tương ứng.
    private readonly _adapters: Map<string, Adapter> = new Map();

    /**
     * @name register
     * @method
     * @description Đăng ký một adapter mới với manager.
     * @param {string} format - Tên định danh cho định dạng/cơ chế lưu trữ.
     * @param {Adapter} adapter - Thể hiện của adapter cần đăng ký.
     */
    public register(format: string, adapter: Adapter): void {
        this._adapters.set(format, adapter);
    }

    /**
     * @name save
     * @method
     * @description Lưu trạng thái hiện tại của workspace bằng một adapter cụ thể.
     * @param {Workspace} workspace - Workspace chứa trạng thái cần lưu.
     * @param {string} path - Định danh nơi lưu (tên file, key, etc.).
     * @param {string} format - Định dạng cần sử dụng (để chọn adapter).
     * @returns {Promise<void>}
     */
    public async save(workspace: Workspace, path: string, format: string): Promise<void> {
        const adapter = this._adapters.get(format);
        if (!adapter) {
            throw new Error(`Adapter cho định dạng "${format}" không được tìm thấy.`);
        }

        const _context = workspace.services.resolve(Context)!;
        const viewport = workspace.services.resolve(Viewport)!;
        const _schema = workspace.services.resolve(Schema)!;

        // TODO: Triển khai logic serialization ở đây.
        const contextJson = {}; // Placeholder
        const viewportJson = { transform: viewport.transform };
        const schemaJson = {}; // Placeholder

        const snapshot = new Snapshot(contextJson, viewportJson, schemaJson);
        await adapter.save(snapshot, path);
    }

    /**
     * @name load
     * @method
     * @description Tải trạng thái cho workspace từ một nguồn bằng một adapter cụ thể.
     * @param {Workspace} workspace - Workspace để áp dụng trạng thái đã tải.
     * @param {string} path - Định danh nơi cần tải.
     * @param {string} format - Định dạng cần sử dụng.
     * @returns {Promise<void>}
     */
    public async load(workspace: Workspace, path: string, format: string): Promise<void> {
        const adapter = this._adapters.get(format);
        if (!adapter) {
            throw new Error(`Adapter cho định dạng "${format}" không được tìm thấy.`);
        }

        const snapshot = await adapter.load(path);

        // TODO: Triển khai logic deserialization ở đây.
        const _context = workspace.services.resolve(Context)!;
        const _viewport = workspace.services.resolve(Viewport)!;
        const _schema = workspace.services.resolve(Schema)!;
        const _snapshot = snapshot; // Mark as unused for now
    }
}
