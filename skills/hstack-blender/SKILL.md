---
name: hstack-blender
description: "Build, animate, render, check and export 3D work in Blender with headless tools. Use /hstack-blender for Blender, .blend, bpy, geometry nodes, rigging, UVs, baking, Cycles or EEVEE renders, and GLB, FBX or USD export."
metadata:
  version: "1.0.0"
---

# Blender

28 Blender skills and 45 headless tools by [EL4CTEO](https://github.com/EL4CTEO/blender-skills), for Blender 5.2 LTS
and 5.3. This page picks the right one. Resolve paths from this skill's real directory, after following symlinks.

`B` below is `<this skill>/third_party/blender-skills/skills`.

## Start

1. Read `B/blender-core/SKILL.md`. It covers live sessions, saved files, and how to read a tool's result.
2. Pick one specialist from the table and read `B/<name>/SKILL.md`. Open another only when the work reaches that stage.
3. Check that Blender is found, and see the tools:

   ```sh
   RUN="<this skill>/third_party/blender-skills/skills/blender-core/scripts/run_in_blender.py"
   python3 "$RUN" --which
   python3 "$RUN" --list
   python3 "$RUN" --tool qa_check -- --help
   ```

The specialists write commands as `python skills/blender-core/scripts/run_in_blender.py`. Use `python3 "$RUN"` instead
and stay in the user's project folder, so relative file paths keep working. The runner needs Python 3.9 or newer. If
Blender is not found, set `BLENDER_EXE` to its path. If it is not installed, say so; don't install it unasked.

## Pick a specialist

| Work | Name |
|---|---|
| Units, names, collections, linked libraries | `blender-scene-setup` |
| Props, furniture, vehicles, bevels and booleans | `blender-hardsurface-modeling` |
| Organic forms, multires, remesh | `blender-sculpting` |
| Retopology, UV unwrap and packing, texel density | `blender-retopology-uv` |
| Materials, wear, decals, painting | `blender-pbr-materials` |
| Normal, AO and other baked maps | `blender-texture-baking` |
| Procedural node tools and modifiers | `blender-geometry-nodes` |
| PLY and SPZ splat scans (native editing needs 5.3) | `blender-gaussian-splats` |
| Armatures, Rigify, skin weights | `blender-character-rigging` |
| Shape keys, visemes, facial rigs | `blender-facial-shapekeys` |
| Keyframes, mocap retargeting, walk cycles | `blender-animation` |
| Clothes that follow a body | `blender-clothing` |
| Hair, fur and hair cards | `blender-hair-grooming` |
| Triangle budgets, LODs, collision | `blender-game-optimization` |
| FBX, GLB and USD delivery, and re-import checks | `blender-export-pipelines` |
| Framing, safe areas, clipping | `blender-camera-framing` |
| Studio light, HDRI, turntables | `blender-lighting-lookdev` |
| Stills, sequences, passes, colour | `blender-rendering` |
| Plates, grade, bloom | `blender-compositing` |
| Toon shading, outlines, Line Art | `blender-stylized-npr` |
| Terrain, scattering, modular kits | `blender-environment-kits` |
| Sky, fog, rain, snow, lightning | `blender-weather-fx` |
| Cloth, rigid bodies, fluids, caches | `blender-simulation` |
| Video sequencing, camera tracking | `blender-video-editing` |
| Add-ons and extensions | `blender-addon-development` |
| Folders of files, batch conversion | `blender-pipeline-automation` |
| Mesh checks and review images | `blender-asset-qa` |

## Rules

- Keep the user's file safe. Save edits to a new `.blend` with `--save`, and never reset an open session.
- `ok` means the tool ran. `pass` means the check passed. Use `--require-pass` when a check decides the next step.
- Finish geometry with `qa_check` and look at a rendered image. Finish an export by importing it again with `check_export`.
- Report the Blender version, the files written, measured results, and anything you did not check, such as the target
  game engine.
- A web page that shows the model also needs `../hstack-ui/SKILL.md` and `../hstack-webperf/SKILL.md`. A Remotion product
  video belongs to `../hstack-motion/SKILL.md`.

## Credits

The Blender skills, references and tools are by [EL4CTEO](https://github.com/EL4CTEO/blender-skills) and contributors
(MIT), copied unchanged at commit `b41afe2`; see `<this skill>/third_party/blender-skills/NOTICE.md`. If they save you time, you can
[sponsor the author](https://github.com/sponsors/EL4CTEO).
