// HUD en TypeScript nativo que escucha señales del Autoload GameState
export default class HUD extends CanvasLayer {
	@onready("ScoreLabel")
	score_label!: Label;

	@onready("InfoLabel")
	info_label!: Label;

	_ready(): void {
		const gs = this.get_node("/root/GameState") as any;
		if (gs) {
			gs.connect("score_updated", this, "_on_score_updated");
			this._on_score_updated(gs.score, gs.high_score);
		}
		if (this.info_label) {
			this.info_label.text = "WASD / Flechas para mover | 100% JS + TS (QuickJS)";
		}
	}

	_on_score_updated(score: number, high_score: number): void {
		if (this.score_label) {
			this.score_label.text = `Estrellas: ${score}  |  Récord: ${high_score}`;
		}
	}
}
