// Estrella coleccionable en TypeScript nativo
export default class Star extends Area2D {
    @export
    points: number = 10;

    @signal("collected_points")
    collected;

    private elapsed: number = 0;

    _ready(): void {
        const shape = new CollisionShape2D();
        const circle = new CircleShape2D();
        circle.radius = 16;
        shape.shape = circle;
        this.add_child(shape);

        this.connect("body_entered", this, "_on_body_entered");
        this.update();
    }

    _process(delta: number): void {
        this.elapsed += delta;
        this.rotation = this.elapsed * 1.6;
        const s = 1.0 + Math.sin(this.elapsed * 5.0) * 0.12;
        this.scale = new Vector2(s, s);
    }

    _on_body_entered(body: Node): void {
        if (body && body.is_in_group("player")) {
            const gameState = this.get_node("/root/GameState") as any;
            if (gameState) {
                gameState.add_score(this.points);
            }
            this.emit_signal("collected", this.points);
            this.queue_free();
        }
    }

    _draw(): void {
        const outer = 14;
        const inner = 6;
        const pts: Vector2[] = [];
        for (let i = 0; i < 10; i++) {
            const angle = (i * PI) / 5 - PI / 2;
            const r = i % 2 === 0 ? outer : inner;
            pts.push(new Vector2(Math.cos(angle) * r, Math.sin(angle) * r));
        }
        this.draw_colored_polygon(PoolVector2Array(pts), new Color(1.0, 0.85, 0.18, 1.0));
        this.draw_circle(new Vector2(0, 0), 3, Color.white);
    }
}
