# Unity setup guide

## Required computer
Unity Editor is not available on iPhone. Use a Windows PC or Mac for Editor work. iOS builds require macOS with Xcode; Android builds can be produced on Windows or macOS after installing Android Build Support.

## Create the project
1. Install Unity Hub and a current Unity 6 LTS Editor.
2. In Unity Hub choose New project → Universal 3D (URP).
3. Name the project ATOMIX.
4. Open once, close Unity, then copy this repository's `Assets/_Project` directory into the new project's `Assets/_Project`.
5. Keep Unity-generated `ProjectSettings`, `Packages/manifest.json`, and `Packages/packages-lock.json` initially. Install packages through Package Manager rather than replacing generated versions with guessed pins.
6. Window → Package Manager: install Input System, Localization, Test Framework. URP is included by the template. Enable the new Input System when Unity prompts, then restart.

## Input Actions asset
Create `Assets/_Project/Settings/ATOMIX_InputActions.inputactions` in the Input Actions editor.
- Action Map Player: Move (Value/Vector2), Look (Value/Vector2), Interact (Button), SwitchCamera (Button), Sprint (Button), Pause (Button).
- Keyboard bindings: WASD, mouse delta, E, V, Shift, Escape.
- Gamepad bindings: left stick, right stick, south button, right shoulder, left stick press, start.
- Touch UI: connect virtual joystick and look-area UI to Move and Look actions. Use the same actions for desktop and touch.

## Scenes to create
Create and add these scenes to Build Settings in this order:
1. Bootstrap
2. MainMenu
3. Laboratory

Bootstrap: empty root with AppBootstrap. Add a simple transition to MainMenu after initialization.
MainMenu: Canvas or UI Toolkit Document with Continue, Free Lab, Experiments, Knowledge Base, Settings and language selection. Wire scene navigation buttons to SceneNavigation. Until the other screens exist, show disabled state rather than fake actions.
Laboratory: greybox room, floor and colliders, directional light, Player prefab, workbench and a few equipment prefabs.

## Player prefab
- Root: CharacterController, PlayerMovement, PlayerInteractor, CameraController.
- CameraPivot child at local (0, 1.6, 0).
- Main Camera child under CameraPivot.
- Assign CameraPivot and Main Camera to CameraController.
- Assign Main Camera to PlayerInteractor.
- Assign InputActionReference fields to actions from Player map.
- Set the camera collision mask to exclude the Player layer to prevent self-collision.
- Use a capsule collider through CharacterController; ensure equipment colliders are on an interactable layer.

## Important camera note
The CameraController expects its transform to be the yaw pivot and CameraPivot to be its child. For the first-person view, hide the player head mesh locally to avoid clipping. Test camera collision around corners and narrow benches.

## Mobile baseline
- Landscape orientation.
- Start with HDR off, MSAA 2x, render scale 1.0, limited additional lights and shadow distance around 25–35 m.
- These are starting values, not guarantees. Profile on representative Android and iPhone devices.
- Target 60 FPS where hardware allows; provide a stable 30 FPS quality tier.
- Use baked lighting for static room geometry, LODs for larger objects, compressed textures and pooled effects.

## Verification
Run EditMode tests for pure logic and PlayMode tests for player, camera and scene wiring. Test touch input, pause/resume, orientation, save/load, and low-memory behavior on actual devices. Do not claim mobile performance until profiled on devices.
