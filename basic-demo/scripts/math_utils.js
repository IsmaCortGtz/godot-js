// Utilidades matemáticas en JavaScript puro (ES Module, sin npm)
export function clampNumber(value, min, max) {
	return Math.max(min, Math.min(max, value));
}

export function randomPointInRect(width, height, margin = 48) {
	return new Vector2(
		rand_range(margin, width - margin),
		rand_range(margin, height - margin)
	);
}
