// Chú thích: File này định nghĩa lớp 'Workspace', bộ điều phối cấp cao nhất của ứng dụng.
// Lớp này chịu trách nhiệm khởi tạo, quản lý vòng đời, và kết nối tất cả các module
// và dịch vụ lại với nhau thành một hệ thống hoàn chỉnh và hoạt động. Nó là điểm khởi đầu
// của toàn bộ logic ứng dụng.

// Nhập tất cả các service và manager từ các module tương ứng.
import { Locator } from '../services';
import { Context } from '../core';
import { Clock } from '../utilities';
import { Configuration } from '../configuration';
import { Console as Logger } from '../logging';
import { Index, Quadtree } from '../spatial';
import { Manager as AssetManager } from '../assets';
import { Schema } from '../schema';
import { Manager as InteractionManager } from '../interaction';
import { Manager as SystemManager } from '../systems';
import { Renderer, Canvas, Viewport } from '../rendering';
import { Messenger } from '../events';
import { History } from '../history';
import { Engine as SimulationEngine } from '../simulation';
import { Manager as PluginManager } from '../plugins';
import { Manager as PersistenceManager } from '../persistence';
import { State as UiState } from '../ui';

/**
 * @name Workspace
 * @class
 * @description Lớp chính, điều phối toàn bộ ứng dụng, khởi tạo và quản lý tất cả các dịch vụ.
 */
export class Workspace {
    // Chú thích: Service Locator, chứa tham chiếu đến tất cả các dịch vụ cốt lõi của ứng dụng.
    public readonly services: Locator = new Locator();
    // Chú thích: Cờ boolean kiểm soát vòng lặp chính của ứng dụng.
    public running: boolean = false;
    // Chú thích: Đồng hồ để tính toán delta time cho mỗi frame.
    private readonly _clock: Clock = new Clock();

    /**
     * @constructor
     * @description Hàm khởi tạo của Workspace.
     * @param {HTMLCanvasElement} canvasElement - Phần tử <canvas> mà renderer sẽ vẽ lên.
     */
    constructor(canvasElement: HTMLCanvasElement) {
        // Gọi phương thức setup để khởi tạo tất cả các dịch vụ.
        this.setup(canvasElement);
    }

    // Chú thích: Phương thức private để khởi tạo và đăng ký tất cả các dịch vụ.
    private setup(canvasElement: HTMLCanvasElement): void {
        // Khởi tạo tất cả các dịch vụ và manager.
        const servicesToRegister = [
            new Context(),
            new Configuration(),
            new Logger(),
            new Messenger(),
            new AssetManager(),
            new Schema(),
            new History(),
            new InteractionManager(),
            new SystemManager(),
            new Viewport(),
            new Canvas(canvasElement), // Renderer cụ thể được khởi tạo với canvas element.
            new Quadtree({ x: -5000, y: -5000, width: 10000, height: 10000 }, 4), // Ví dụ về bounds cho spatial index.
            new SimulationEngine(),
            new PluginManager(),
            new PersistenceManager(),
            new UiState()
        ];

        // Đăng ký tất cả các dịch vụ vào Locator.
        for (const service of servicesToRegister) {
            this.services.register(service);
        }

        // TODO: Đăng ký các system cụ thể vào SystemManager.
        // Ví dụ: systemManager.register(new RenderSystem(this));
        //        systemManager.register(new MovementSystem(this));

        // Khởi tạo các system đã đăng ký.
        this.services.resolve(SystemManager)!.initialize(this);
    }

    // Chú thích: Vòng lặp chính của ứng dụng, được gọi liên tục bằng requestAnimationFrame.
    private loop(): void {
        // Nếu không ở trạng thái 'running', dừng vòng lặp.
        if (!this.running) return;

        // Tính toán delta time từ lần gọi trước.
        const delta = this._clock.tick();
        // Lấy SystemManager từ locator.
        const systemManager = this.services.resolve(SystemManager)!;

        // Cập nhật tất cả các system.
        systemManager.update(delta, this);

        // Yêu cầu trình duyệt gọi lại hàm loop ở frame tiếp theo.
        requestAnimationFrame(() => this.loop());
    }

    /**
     * @name start
     * @method
     * @description Bắt đầu vòng lặp chính của ứng dụng.
     */
    public start(): void {
        this.running = true;
        this.loop();
    }

    /**
     * @name shutdown
     * @method
     * @description Dừng vòng lặp chính và thực hiện dọn dẹp.
     */
    public shutdown(): void {
        this.running = false;
        // Gọi phương thức destroy của tất cả các system.
        this.services.resolve(SystemManager)!.destroy(this);
    }
}
