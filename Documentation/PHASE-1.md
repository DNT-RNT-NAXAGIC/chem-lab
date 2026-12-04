# Phase 1 — Foundation

## Scope
- Unity 6 LTS project using URP.
- Bootstrap, MainMenu and Laboratory scenes.
- Player movement and one-camera first/third-person switching.
- Input System actions for keyboard, gamepad and touch.
- Raycast-based equipment interaction.
- Local JSON persistence.
- HY/RU/EN localization tables.
- Android and iOS build configuration and device profiling.

## Milestones
1. Project shell and package setup.
2. Scenes and navigation.
3. Player prefab and input.
4. Camera modes and collision.
5. Equipment interaction and inspection UI.
6. Local save/load and settings.
7. Localization and accessibility.
8. Device tests and performance profiling.

## Acceptance criteria
- No compile errors or critical startup exceptions.
- Main menu navigation only exposes implemented destinations.
- Player movement is bounded by colliders.
- Both camera modes work and do not remain obstructed after camera collision.
- Equipment is selectable only within configured range and layer mask.
- Save data validates schema version and handles missing/corrupt files.
- HY/RU/EN tables display correctly, including Armenian glyph coverage.
- Touch controls work on target devices.
- Performance is measured on real devices; 60 FPS is a target, not an unverified claim.

## Not included in Phase 1
Chemical reaction engine, Supabase, AI tutor, full experiment catalogue, Physics Lab and Biology Lab. These belong to later phases.
