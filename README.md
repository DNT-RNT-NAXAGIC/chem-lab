# Քիմիայի կաբինետ · Кабинет химии

Interactive Armenian/Russian school laboratory. React provides a small educational interface; Three.js renders actual movable vessels, stock bottles, liquids and furniture. No server is required for chemistry and no AI service supplies reaction results.

## Run and validate

Use Node 22.13 or newer. `npm install`, `npm run dev`, `npm test`, `npm run lint`, `npx tsc --noEmit`, `npm run build`. The Sites manifest identifies the existing deployment; do not register a second project.

## Controls

- Left drag: take a real object and move it. Double click or C: open/close a stock bottle.
- While holding: Q/E or Shift + mouse: tilt; R: upright; Z/X: lower/raise. A/D: aspirate/dispense with a submerged pipette or dropper tip.
- The receiving mouth must be below the pouring lip. Flow starts only when the free surface reaches the lip. The yellow ring indicates where the stream lands. Missed or overflowing liquid is accounted as waste.
- Right drag: orbit. Middle drag or Shift + right drag: pan. WASD/arrows: translate camera when not holding an object. Wheel: zoom.
- F or the focus icon: isolated inspection, mouse drag rotates in two axes through horizontal positions. Esc returns to the saved camera. Inspection pauses the experiment and rotates a copy, so examining a vessel cannot spill its contents. Distance is measured in scene units, not calibrated physical metres.
- Place a vessel on the heater and click its temperature control. Put a vessel in the sink to wash it. Stir by moving a submerged glass rod. A funnel routes liquid only when seated above a vessel.

## Modules and scientific scope

`chemistry`: quantities in mol, liquid volume in mL, proportional transfer, dilution, limiting reagents, heat and optical state. `reactions`: 22 stoichiometric recipes and separate indicator/binding observations, with educational source links. `simulation`: spatial interaction and waste accounting. `liquids`: cross-section integration for a horizontal free surface and angle-dependent pouring. `equipment` / `reagents`: profiles, capacities and 42 bilingual stock records. `rendering`: glass optics, materials and room. `particles`: pooled instanced precipitates, sediment, gas and evaporation visuals. `physics`: controls and optional synthesized audio. `ui`: React bridge and optional feature-detected WebMCP tools.

Current molar composition is available beside the selected vessel. Stock labels give initial concentration; transferred/diluted contents are calculated from actual mol and mL. Solid stock quantities are grams, not fabricated liquid volume. No reaction is shown merely because two arbitrary names were selected.

This is a bounded educational model, not a chemical prediction service. Only database reactions are supported. Additive liquid volumes, approximate solubility, accelerated kinetics/settling and lumped heat transfer are used. Colour follows Beer–Lambert-inspired absorption and indicator chemistry; coefficients are illustrative, not calibrated absorption spectra. Refraction is a screen-space approximation. Precipitate grains are magnified to make their formation visible; the model does not solve CFD, nucleation, full acid-base equilibrium, or every possible mixture. Source links document identities, phase, colours and equations, not these chosen animation rates. Dangerous real-world procedures are not provided.

## Verification

The deterministic suite checks volume and atom conservation, capacity boundaries, Cu(OH)2 stoichiometry and gradual formation, decanting, gas and heat, dissolution, optical dilution, submerged pipette transfer and horizontal liquid geometry under tilt. A separate browser acceptance run exercised physical mouse dragging, cap opening, keyboard tilt, two successive pours, volume conservation, precipitation, inspection, camera controls and Armenian localization with no JavaScript errors.

Rendering uses static furniture batching, instanced particles, reusable geometry buffers, cached shadows and automatic resolution reduction on slow GPUs. 60 FPS is a target, not a guarantee; the local Intel HD Graphics 500 was substantially slower in the full room than in isolated inspection. State currently lasts until reload. Public hosting depends on the provider and cannot be guaranteed forever.
