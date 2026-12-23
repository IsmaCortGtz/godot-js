# Engine Singletons (All 26 Singletons)

[← Built-in Functions](builtin-functions.md) | [Next: Core and Scene Classes →](core-and-scene-classes.md)

Every Godot 3.x [Engine Singleton](https://docs.godotengine.org/en/3.6/classes/index.html) is exposed directly as a global constant and under `godot.*`.

---

## Gameplay & Input

### `Input` — [Docs](https://docs.godotengine.org/en/3.6/classes/class_input.html)
```javascript
const move = Input.get_vector("move_left", "move_right", "move_up", "move_down");
if (Input.is_action_just_pressed("ui_accept")) {
    console.log("Mouse:", Input.get_mouse_mode(), move.toString());
}
```

### `InputMap` — [Docs](https://docs.godotengine.org/en/3.6/classes/class_inputmap.html)
```javascript
if (!InputMap.has_action("jump")) {
    InputMap.add_action("jump");
}
console.log(InputMap.get_actions());
```

---

## OS, Engine & Time

### `OS` — [Docs](https://docs.godotengine.org/en/3.6/classes/class_os.html)
```javascript
console.log(OS.get_name(), OS.get_screen_size().toString(), OS.get_user_data_dir());
```

### `Engine` — [Docs](https://docs.godotengine.org/en/3.6/classes/class_engine.html)
```javascript
console.log("FPS:", Engine.get_frames_per_second(), "Editor:", Engine.editor_hint);
console.log("Version:", Engine.get_version_info().string);
```

### `Time` — [Docs](https://docs.godotengine.org/en/3.6/classes/class_time.html)
```javascript
console.log(Time.get_datetime_string_from_system(), Time.get_ticks_msec());
```

### `ProjectSettings` — [Docs](https://docs.godotengine.org/en/3.6/classes/class_projectsettings.html)
```javascript
const name = ProjectSettings.get_setting("application/config/name");
console.log("Project:", name, ProjectSettings.globalize_path("user://save.json"));
```

### `Performance` — [Docs](https://docs.godotengine.org/en/3.6/classes/class_performance.html)
```javascript
console.log("FPS:", Performance.get_monitor(Performance.TIME_FPS));
console.log("Nodes:", Performance.get_monitor(Performance.OBJECT_NODE_COUNT));
```

---

## Resources, Data & Introspection

### `ResourceLoader` — [Docs](https://docs.godotengine.org/en/3.6/classes/class_resourceloader.html)
```javascript
if (ResourceLoader.exists("res://icon.png")) {
    const tex = ResourceLoader.load("res://icon.png");
    console.log(tex.get_size().toString());
}
```

### `ResourceSaver` — [Docs](https://docs.godotengine.org/en/3.6/classes/class_resourcesaver.html)
```javascript
const mat = new SpatialMaterial();
ResourceSaver.save("user://material.tres", mat);
```

### `GodotJSON` (`godot.JSON`) — [Docs](https://docs.godotengine.org/en/3.6/classes/class_json.html)
```javascript
const result = GodotJSON.parse('{"score": 42}');
if (result.error === OK) {
    console.log(GodotJSON.print(result.result, "  "));
}
```

### `Marshalls` — [Docs](https://docs.godotengine.org/en/3.6/classes/class_marshalls.html)
```javascript
const b64 = Marshalls.utf8_to_base64("GodotJS");
console.log(b64, Marshalls.base64_to_utf8(b64));
```

### `Geometry` — [Docs](https://docs.godotengine.org/en/3.6/classes/class_geometry.html)
```javascript
const poly = PoolVector2Array([new Vector2(0, 0), new Vector2(10, 0), new Vector2(5, 10)]);
console.log(Geometry.is_point_in_polygon(new Vector2(5, 5), poly)); // true
```

### `ClassDB` — [Docs](https://docs.godotengine.org/en/3.6/classes/class_classdb.html)
```javascript
console.log(ClassDB.class_exists("Node2D"), ClassDB.get_parent_class("Sprite"));
```

### `TranslationServer` — [Docs](https://docs.godotengine.org/en/3.6/classes/class_translationserver.html)
```javascript
console.log("Locale:", TranslationServer.get_locale());
console.log(TranslationServer.translate("HELLO"));
```

---

## Networking

### `IP` — [Docs](https://docs.godotengine.org/en/3.6/classes/class_ip.html)
```javascript
console.log("Local addresses:", IP.get_local_addresses());
```

---

## Low-Level Servers

### `VisualServer` — [Docs](https://docs.godotengine.org/en/3.6/classes/class_visualserver.html)
```javascript
const clear = VisualServer.get_clear_color();
console.log(clear.toString());
```

### `AudioServer` — [Docs](https://docs.godotengine.org/en/3.6/classes/class_audioserver.html)
```javascript
console.log("Master vol dB:", AudioServer.get_bus_volume_db(0), "Buses:", AudioServer.get_bus_count());
```

### `PhysicsServer` — [Docs](https://docs.godotengine.org/en/3.6/classes/class_physicsserver.html)
```javascript
const space = PhysicsServer.space_create();
PhysicsServer.free_rid(space);
```

### `Physics2DServer` — [Docs](https://docs.godotengine.org/en/3.6/classes/class_physics2dserver.html)
```javascript
const shape = Physics2DServer.circle_shape_create();
Physics2DServer.shape_set_data(shape, 16.0);
Physics2DServer.free_rid(shape);
```

### `NavigationServer` — [Docs](https://docs.godotengine.org/en/3.6/classes/class_navigationserver.html)
```javascript
console.log("Maps:", NavigationServer.get_maps().length);
```

### `Navigation2DServer` — [Docs](https://docs.godotengine.org/en/3.6/classes/class_navigation2dserver.html)
```javascript
console.log("2D Maps:", Navigation2DServer.get_maps().length);
```

### `NavigationMeshGenerator` — [Docs](https://docs.godotengine.org/en/3.6/classes/class_navigationmeshgenerator.html)
```javascript
console.log(NavigationMeshGenerator.get_class());
```

### `ARVRServer` — [Docs](https://docs.godotengine.org/en/3.6/classes/class_arvrserver.html)
```javascript
console.log("Interfaces:", ARVRServer.get_interfaces());
```

### `CameraServer` — [Docs](https://docs.godotengine.org/en/3.6/classes/class_cameraserver.html)
```javascript
console.log("Camera feeds:", CameraServer.get_feed_count());
```

---

## Platform Bridges

### `JavaScript` (HTML5 export) — [Docs](https://docs.godotengine.org/en/3.6/classes/class_javascript.html)
```javascript
if (OS.get_name() === "HTML5") {
    const ua = JavaScript.eval("navigator.userAgent");
    console.log(ua);
}
```

### `JavaClassWrapper` (Android export) — [Docs](https://docs.godotengine.org/en/3.6/classes/class_javaclasswrapper.html)
```javascript
if (OS.get_name() === "Android") {
    const cls = JavaClassWrapper.wrap("android.os.Build");
    console.log(cls.MODEL);
}
```

---

[← Built-in Functions](builtin-functions.md) | [Next: Core and Scene Classes →](core-and-scene-classes.md)
