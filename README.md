# ATOMIX — Virtual Science Laboratory

ATOMIX is a mobile-first 3D educational science laboratory built with Unity 6 LTS, C# and URP.

## Product direction
- Android and iOS first; desktop Editor support for development.
- Chemistry first, then Physics and Biology.
- Free Lab and guided educational assignments.
- First-person / third-person camera modes.
- Armenian (HY), Russian (RU), English (EN).
- Offline-first foundation. Supabase is planned for a later phase.
- Scientific calculations are kept separate from Unity presentation.

## Repository status
This repository has been reset from the previous web-based chemistry lab to the ATOMIX Unity foundation. The previous source remains recoverable from Git history, but is no longer part of the current `main` tree.

This commit contains the initial Unity source foundation and setup documentation. Unity-generated scene assets and platform build artifacts must be created/verified in Unity Editor on a computer; they are not fabricated as serialized scene files here.

## Start on a computer
1. Install Unity Hub: https://unity.com/download
2. Install a current Unity 6 LTS Editor.
3. Create a new project using **Universal 3D (URP)** and name it `ATOMIX`.
4. Close Unity, then copy this repository's `Assets/_Project` folder into the new project's `Assets/_Project` folder. Merge the `Packages` and `ProjectSettings` guidance from `Documentation/SETUP.md`; do not replace Unity-generated project settings blindly.
5. Reopen the project and allow Unity to import scripts.
6. Follow `Documentation/SETUP.md` to create scenes, Input Actions, prefabs and UI assets.

## Architecture
See `Documentation/ARCHITECTURE.md` and `Documentation/PHASE-1.md`.

## Safety and scientific scope
ATOMIX is an educational simulation, not a substitute for supervised laboratory practice. The first phase focuses on navigation, interaction, localization and local persistence. Chemistry simulations will be introduced in a later phase with bounded, documented models. The app does not teach dangerous real-world procedures.

## License
No license has been selected yet. Do not assume the source is open for reuse until a license is added.
