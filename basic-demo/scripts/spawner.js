import { randomPointInRect } from "./math_utils.js";
import Star from "./star.ts";

// Spawner escrito en JavaScript que importa una clase TypeScript (Star) y un módulo JS (math_utils)
export default class StarSpawner extends Node2D {
    static exports = {
        spawn_interval: 1.5,
        max_stars: 6,
    };

    timer = 0.0;
    active_stars = 0;
    spawned_total = 0;

    _ready() {
        randomize();
        // Generar 3 estrellas iniciales
        for (let i = 0; i < 3; i++) {
            this.spawn_star();
        }
    }

    _process(delta) {
        this.timer += delta;
        if (this.timer >= this.spawn_interval && this.active_stars < this.max_stars) {
            this.timer = 0.0;
            this.spawn_star();
        }
    }

    spawn_star() {
        const star = new Star();
        star.position = randomPointInRect(800, 600, 64);
        star.connect("collected", this, "_on_star_collected");
        this.add_child(star);
        this.active_stars++;
        this.spawned_total++;
    }

    _on_star_collected(_points) {
        this.active_stars = Math.max(0, this.active_stars - 1);
    }
}
