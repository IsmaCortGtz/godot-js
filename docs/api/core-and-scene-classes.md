# Core and Scene Classes

[← Engine Singletons](engine-singletons.md) | [Next: Global Constants and Enums →](global-constants.md)

Every class registered in Godot's `ClassDB` is available directly in JavaScript and TypeScript. Below are concise JS examples for every major subsystem, linked to the official [Godot 3.6 Class Reference](https://docs.godotengine.org/en/3.6/classes/index.html).

---

## Core Objects & Resources

Docs: [Object](https://docs.godotengine.org/en/3.6/classes/class_object.html), [Reference](https://docs.godotengine.org/en/3.6/classes/class_reference.html), [Resource](https://docs.godotengine.org/en/3.6/classes/class_resource.html), [PackedScene](https://docs.godotengine.org/en/3.6/classes/class_packedscene.html).

```javascript
const obj = new GodotObject();
obj.set_meta("tag", "demo");
console.log(obj.get_meta("tag"), obj.get_class());
obj.free();

const scene = preload("res://scenes/Main.tscn");
const instance = scene.instance();
```

---

## Filesystem, Config & Threading

Docs: [File](https://docs.godotengine.org/en/3.6/classes/class_file.html), [Directory](https://docs.godotengine.org/en/3.6/classes/class_directory.html), [ConfigFile](https://docs.godotengine.org/en/3.6/classes/class_configfile.html), [Thread](https://docs.godotengine.org/en/3.6/classes/class_thread.html), [Mutex](https://docs.godotengine.org/en/3.6/classes/class_mutex.html), [Semaphore](https://docs.godotengine.org/en/3.6/classes/class_semaphore.html).

```javascript
// Writing and reading a file
const f = new File();
if (f.open("user://hello.txt", File.WRITE) === OK) {
    f.store_string("Hello from GodotJS!");
    f.close();
}

// Listing a directory
const dir = new Directory();
if (dir.open("res://scripts") === OK) {
    dir.list_dir_begin(true, true);
    let file = dir.get_next();
    while (file !== "") {
        console.log("Script:", file);
        file = dir.get_next();
    }
    dir.list_dir_end();
}

// ConfigFile
const cfg = new ConfigFile();
cfg.set_value("audio", "volume", 0.8);
cfg.save("user://settings.cfg");
```

---

## Scene Tree & Nodes

Docs: [Node](https://docs.godotengine.org/en/3.6/classes/class_node.html), [SceneTree](https://docs.godotengine.org/en/3.6/classes/class_scenetree.html), [Timer](https://docs.godotengine.org/en/3.6/classes/class_timer.html).

```javascript
export default class Manager extends Node {
    _ready() {
        const hud = this.$("HUD");
        const timer = new Timer();
        timer.wait_time = 2.0;
        timer.one_shot = true;
        timer.connect("timeout", this, "_on_timeout");
        this.add_child(timer);
        timer.start();
    }

    _on_timeout() {
        this.get_tree().call_group("enemies", "alert");
    }
}
```

---

## 2D Nodes & Custom Drawing

Docs: [CanvasItem](https://docs.godotengine.org/en/3.6/classes/class_canvasitem.html), [Node2D](https://docs.godotengine.org/en/3.6/classes/class_node2d.html), [Sprite](https://docs.godotengine.org/en/3.6/classes/class_sprite.html), [KinematicBody2D](https://docs.godotengine.org/en/3.6/classes/class_kinematicbody2d.html), [RigidBody2D](https://docs.godotengine.org/en/3.6/classes/class_rigidbody2d.html), [Area2D](https://docs.godotengine.org/en/3.6/classes/class_area2d.html), [RayCast2D](https://docs.godotengine.org/en/3.6/classes/class_raycast2d.html), [TileMap](https://docs.godotengine.org/en/3.6/classes/class_tilemap.html), [Camera2D](https://docs.godotengine.org/en/3.6/classes/class_camera2d.html).

```javascript
export default class Drawable extends Node2D {
    _ready() {
        const cam = new Camera2D();
        cam.current = true;
        this.add_child(cam);
        this.update();
    }

    _draw() {
        this.draw_circle(Vector2.ZERO, 24, Color.cornflower);
        this.draw_line(new Vector2(-30, 0), new Vector2(30, 0), Color.white, 2.0);
    }
}
```

---

## 3D Nodes

Docs: [Spatial](https://docs.godotengine.org/en/3.6/classes/class_spatial.html), [MeshInstance](https://docs.godotengine.org/en/3.6/classes/class_meshinstance.html), [SpatialMaterial](https://docs.godotengine.org/en/3.6/classes/class_spatialmaterial.html), [Camera](https://docs.godotengine.org/en/3.6/classes/class_camera.html), [DirectionalLight](https://docs.godotengine.org/en/3.6/classes/class_directionallight.html), [KinematicBody](https://docs.godotengine.org/en/3.6/classes/class_kinematicbody.html).

```javascript
export default class World3D extends Spatial {
    _ready() {
        const cube = new MeshInstance();
        cube.mesh = new CubeMesh();
        const mat = new SpatialMaterial();
        mat.albedo_color = new Color(0.2, 0.7, 1.0);
        cube.material_override = mat;
        this.add_child(cube);

        const cam = new Camera();
        cam.translation = new Vector3(0, 2, 5);
        cam.look_at(Vector3.ZERO, Vector3.UP);
        this.add_child(cam);
    }
}
```

---

## UI (`Control`) & Canvas

Docs: [CanvasLayer](https://docs.godotengine.org/en/3.6/classes/class_canvaslayer.html), [Control](https://docs.godotengine.org/en/3.6/classes/class_control.html), [Label](https://docs.godotengine.org/en/3.6/classes/class_label.html), [Button](https://docs.godotengine.org/en/3.6/classes/class_button.html), [LineEdit](https://docs.godotengine.org/en/3.6/classes/class_lineedit.html), [VBoxContainer](https://docs.godotengine.org/en/3.6/classes/class_vboxcontainer.html), [ProgressBar](https://docs.godotengine.org/en/3.6/classes/class_progressbar.html).

```javascript
export default class Menu extends CanvasLayer {
    _ready() {
        const box = new VBoxContainer();
        const title = new Label();
        title.text = "GodotJS Menu";
        const btn = new Button();
        btn.text = "Play";
        btn.connect("pressed", this, "_on_play");
        box.add_child(title);
        box.add_child(btn);
        this.add_child(box);
    }

    _on_play() {
        console.log("Play pressed!");
    }
}
```

---

## Animation & Audio

Docs: [AnimationPlayer](https://docs.godotengine.org/en/3.6/classes/class_animationplayer.html), [Tween](https://docs.godotengine.org/en/3.6/classes/class_tween.html), [AudioStreamPlayer](https://docs.godotengine.org/en/3.6/classes/class_audiostreamplayer.html).

```javascript
const tween = new Tween();
this.add_child(tween);
tween.interpolate_property(
    sprite,
    "modulate:a",
    1.0,
    0.0,
    0.5,
    Tween.TRANS_LINEAR,
    Tween.EASE_IN_OUT
);
tween.start();
```

---

## Networking & HTTP

Docs: [HTTPRequest](https://docs.godotengine.org/en/3.6/classes/class_httprequest.html), [NetworkedMultiplayerENet](https://docs.godotengine.org/en/3.6/classes/class_networkedmultiplayerenet.html), [WebSocketClient](https://docs.godotengine.org/en/3.6/classes/class_websocketclient.html).

```javascript
export default class Fetcher extends Node {
    _ready() {
        const http = new HTTPRequest();
        this.add_child(http);
        http.connect("request_completed", this, "_on_done");
        http.request("https://example.com");
    }

    _on_done(result, response_code, headers, body) {
        console.log("HTTP status:", response_code, "bytes:", body.length);
    }
}
```

---

## Shaders & Materials

Docs: [Shader](https://docs.godotengine.org/en/3.6/classes/class_shader.html), [ShaderMaterial](https://docs.godotengine.org/en/3.6/classes/class_shadermaterial.html).

```javascript
const shader = new Shader();
shader.code = `
shader_type canvas_item;
uniform vec4 tint : hint_color = vec4(1.0);
void fragment() {
    COLOR = texture(TEXTURE, UV) * tint;
}
`;
const mat = new ShaderMaterial();
mat.shader = shader;
mat.set_shader_param("tint", Color.red);
```

---

[← Engine Singletons](engine-singletons.md) | [Next: Global Constants and Enums →](global-constants.md)
