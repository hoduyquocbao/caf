// Chú thích: File này định nghĩa lớp 'Workspace', bộ điều phối cấp cao nhất của ứng dụng.
// Phiên bản này được cập nhật để tuân thủ quy tắc đặt tên biến đơn từ lowercase.

// Nhập tất cả các service, manager, và các thành phần cần thiết.
import { Locator } from '../services';
import { Context } from '../core';
import { Clock, Color, Vector } from '../utilities';
import { Configuration } from '../configuration';
import { Console as Logger } from '../logging';
import { Quadtree } from '../spatial';
import { Manager as AssetManager, Style } from '../assets';
import { Schema } from '../schema';
import { Manager as InteractionManager } from '../interaction';
import { Manager as SystemManager } from '../systems';
import { Canvas, Viewport } from '../rendering';
import { Messenger } from '../events';
import { History } from '../history';
import { Engine as SimulationEngine } from '../simulation';
import { Manager as PluginManager } from '../plugins';
import { Manager as PersistenceManager } from '../persistence';
import { State as UiState } from '../ui';
import { Positionable, Drawable, Dataable, Linkable, Boundable } from '../components';

import { Renderer } from '../systems/renderer';
import { Linker } from '../systems/linker';

/**
 * @name Workspace
 * @class
 * @description Lớp chính, điều phối toàn bộ ứng dụng.
 */
export class Workspace {
    public readonly services: Locator = new Locator();
    public running: boolean = false;
    private readonly _clock: Clock = new Clock();

    /** @constructor */
    constructor(canvas: HTMLCanvasElement) { // 'canvasElement' -> 'canvas'
        this.setup(canvas);
    }

    private setup(canvas: HTMLCanvasElement): void { // 'canvasElement' -> 'canvas'
        const services = [ // 'servicesToRegister' -> 'services'
            new Context(), new Configuration(), new Logger(), new Messenger(),
            new AssetManager(), new Schema(), new History(), new InteractionManager(),
            new SystemManager(), new Viewport(), new Canvas(canvas),
            new Quadtree({ x: -5000, y: -5000, width: 10000, height: 10000 }, 4),
            new SimulationEngine(), new PluginManager(), new PersistenceManager(), new UiState()
        ];
        for (const service of services) {
            this.services.register(service);
        }

        const assets = this.services.resolve(AssetManager)!;
        const systemmanager = this.services.resolve(SystemManager)!; // 'systemManager' -> 'systemmanager'
        const context = this.services.resolve(Context)!;

        const nodestyle = new Style('default-node', new Color(255, 255, 255), new Color(50, 50, 50), 2); // 'nodeStyle' -> 'nodestyle'
        const linkstyle = new Style('default-link', new Color(0, 0, 0, 0), new Color(100, 100, 100), 1.5); // 'linkStyle' -> 'linkstyle'
        assets.register(nodestyle);
        assets.register(linkstyle);

        systemmanager.register(new Linker());
        systemmanager.register(new Renderer());

        const firstnode = context.entity(); // 'node1' -> 'firstnode'
        context.add(firstnode, new Positionable(new Vector(150, 200)));
        context.add(firstnode, new Drawable('rectangle', 'default-node', 1));
        context.add(firstnode, new Dataable('StartNode', { label: 'Start' }));
        context.add(firstnode, new Boundable(120, 60));

        const secondnode = context.entity(); // 'node2' -> 'secondnode'
        context.add(secondnode, new Positionable(new Vector(450, 200)));
        context.add(secondnode, new Drawable('rectangle', 'default-node', 1));
        context.add(secondnode, new Dataable('ActionNode', { action: 'send_message' }));
        context.add(secondnode, new Boundable(120, 60));

        const firstlink = context.entity(); // 'link1' -> 'firstlink'
        context.add(firstlink, new Linkable(firstnode, secondnode));
        context.add(firstlink, new Drawable('path', 'default-link', 0));

        systemmanager.initialize(this);
    }

    private loop(): void {
        if (!this.running) return;
        const delta = this._clock.tick();
        const systemmanager = this.services.resolve(SystemManager)!; // 'systemManager' -> 'systemmanager'
        systemmanager.update(delta, this);
        requestAnimationFrame(() => this.loop());
    }

    public start(): void {
        this.running = true;
        this.loop();
    }

    public shutdown(): void {
        this.running = false;
        this.services.resolve(SystemManager)!.destroy(this);
    }
}
