import { clampNumber } from "./math_utils.js";

// Jugador escrito en JavaScript puro (sin npm, sin compilación externa)
export default class Player extends KinematicBody2D {
	static exports = {
		speed: 320.0,
	};

	static signals = {
		moved: ["pos"],
	};

	velocity = new Vector2(0, 0);

	_ready() {
		this.add_to_group("player");
		this.update();
		
		const test = ([1,2,3]).map((n) => n);
		console.log(test);
	}

	_physics_process(delta) {
		const dir = new Vector2(0, 0);
		if (Input.is_action_pressed("move_right")) dir.x += 1;
		if (Input.is_action_pressed("move_left")) dir.x -= 1;
		if (Input.is_action_pressed("move_down")) dir.y += 1;
		if (Input.is_action_pressed("move_up")) dir.y -= 1;

		if (dir.length_squared() > 0) {
			dir.normalized();
			const norm = dir.normalized();
			this.velocity = norm.mul(this.speed);
			this.rotation = Math.atan2(norm.y, norm.x) + PI / 2;
		} else {
			this.velocity = new Vector2(0, 0);
		}

		this.move_and_slide(this.velocity);

		const pos = this.position;
		this.position = new Vector2(
			clampNumber(pos.x, 24, 776),
			clampNumber(pos.y, 24, 576)
		);
		this.update();
	}

	_draw() {
		// Nave triangular estilizada dibujada por código
		const pts = PoolVector2Array([
			new Vector2(0, -18),
			new Vector2(14, 14),
			new Vector2(0, 7),
			new Vector2(-14, 14),
		]);
		this.draw_colored_polygon(pts, new Color(0.28, 0.78, 1.0, 1.0));
		this.draw_circle(new Vector2(0, -4), 4, new Color(0.95, 0.98, 1.0, 1.0));
	}
}
