# ATOMIX architecture

## Runtime layers
- Core: bootstrap, app state, scene flow and cross-cutting services.
- Player: movement and player state.
- CameraSystem: first/third-person viewpoints using one Camera component.
- Interaction: raycast selection and interactable contracts.
- Equipment: ScriptableObject definitions and equipment prefabs.
- Learning: guided assignments and evaluation (Phase 3).
- Science: isolated Chemistry, Physics and Biology domain engines (later phases).
- Persistence: local save implementation first; cloud sync adapter later.
- Localization: HY/RU/EN string tables.
- UI: menu, HUD, inspection and feedback.

## Rules
1. Scientific/domain calculations must not depend on MonoBehaviour, Transform, or rendering.
2. Unity components are adapters between input/scene objects and domain services.
3. Content definitions belong in ScriptableObjects or data assets, not hardcoded UI labels.
4. Use stable IDs for equipment, experiments and localization keys.
5. Keep offline core functionality independent from network availability.
6. Add interfaces when there is a real substitution boundary; avoid a global service-locator singleton.
7. Validate all serialized references and fail visibly during development.

## Planned service boundary
Introduce ISaveService before cloud sync. LocalSaveService remains the offline implementation; a future CloudSaveService can synchronize user-owned progress after explicit sign-in. Resolve conflicts deliberately and never make cloud connectivity mandatory for free-lab use.
