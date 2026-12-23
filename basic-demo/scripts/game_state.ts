// Autoload escrito en TypeScript nativo (transpilado en C++ por Godot, sin npm)
export enum GamePhase {
	Playing,
	GameOver,
}

export interface ScorePayload {
	score: number;
	high_score: number;
}

export default class GameState extends Node {
	@signal("score", "high_score")
	score_updated;

	@signal("time_left")
	timer_updated;

	public score: number = 0;
	public high_score: number = 0;
	public time_left: number = 60.0;
	public phase: GamePhase = GamePhase.Playing;

	private readonly save_path: string = "user://star_collector_save.json";

	_ready(): void {
		this.load_high_score();
		this.emit_signal("score_updated", this.score, this.high_score);
		console.log("[GameState TS] Star Collector iniciado!");
	}

	public add_score(points: number): void {
		this.score += points;
		if (this.score > this.high_score) {
			this.high_score = this.score;
			this.save_high_score();
		}
		this.emit_signal("score_updated", this.score, this.high_score);
	}

	public reset(): void {
		this.score = 0;
		this.time_left = 60.0;
		this.phase = GamePhase.Playing;
		this.emit_signal("score_updated", this.score, this.high_score);
	}

	public get_score_payload(): ScorePayload {
		return { score: this.score, high_score: this.high_score };
	}

	private save_high_score(): void {
		const f = new File();
		if (f.open(this.save_path, File.WRITE) === OK) {
			f.store_string(JSON.stringify({ high_score: this.high_score }));
			f.close();
		}
	}

	private load_high_score(): void {
		const f = new File();
		if (f.file_exists(this.save_path) && f.open(this.save_path, File.READ) === OK) {
			try {
				const parsed = JSON.parse(f.get_as_text());
				if (typeof parsed.high_score === "number") {
					this.high_score = parsed.high_score;
				}
			} catch (_e) {
				// ignore corrupt save
			}
			f.close();
		}
	}
}
