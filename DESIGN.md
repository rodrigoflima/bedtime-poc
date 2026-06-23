---
name: "Bedtime"
version: "alpha"
description: "Visual limpo, geométrico e minimalista, focado em alta legibilidade para pais lerem contos para crianças."
scheme: "light"
material_design_version: "Material Design 3"
color_variant: "Tonal Spot"
brand:
  style: "limpo, geométrico, minimalista, acolhedor e altamente legível"
  default_theme: "light"
  primary_seed: "#5667B1"
  secondary_seed: "#7A638F"
  tertiary_seed: "#9C6A4F"
colors:
  primary: "#5667B1"
  onPrimary: "#FFFFFF"
  primaryContainer: "#DFE2FF"
  onPrimaryContainer: "#10194A"
  secondary: "#655879"
  onSecondary: "#FFFFFF"
  secondaryContainer: "#EBDDFF"
  onSecondaryContainer: "#20182D"
  tertiary: "#80583F"
  onTertiary: "#FFFFFF"
  tertiaryContainer: "#FFDCC9"
  onTertiaryContainer: "#2F1508"
  error: "#BA1A1A"
  onError: "#FFFFFF"
  errorContainer: "#FFDAD6"
  onErrorContainer: "#410002"
  background: "#FCF8FF"
  onBackground: "#1B1B21"
  surface: "#FCF8FF"
  onSurface: "#1B1B21"
  surfaceVariant: "#E4E1EC"
  onSurfaceVariant: "#47464F"
  outline: "#777680"
  outlineVariant: "#C8C5D0"
  shadow: "#000000"
  scrim: "#000000"
  inverseSurface: "#303036"
  inverseOnSurface: "#F3EFF7"
  inversePrimary: "#BAC3FF"
  surfaceDim: "#DCD8E0"
  surfaceBright: "#FCF8FF"
  surfaceContainerLowest: "#FFFFFF"
  surfaceContainerLow: "#F6F2FA"
  surfaceContainer: "#F0ECF4"
  surfaceContainerHigh: "#EAE7EF"
  surfaceContainerHighest: "#E5E1E9"
  surfaceTint: "#5667B1"
  primaryFixed: "#DFE2FF"
  primaryFixedDim: "#BAC3FF"
  onPrimaryFixed: "#10194A"
  onPrimaryFixedVariant: "#3E4F97"
  secondaryFixed: "#EBDDFF"
  secondaryFixedDim: "#D0C0E8"
  onSecondaryFixed: "#20182D"
  onSecondaryFixedVariant: "#4D4160"
  tertiaryFixed: "#FFDCC9"
  tertiaryFixedDim: "#F2BA9A"
  onTertiaryFixed: "#2F1508"
  onTertiaryFixedVariant: "#65412B"
typography:
  displayLarge:
    fontFamily: "Nunito"
    fontSize: 57
    lineHeight: 64
    fontWeight: 700
    letterSpacing: 0
  displayMedium:
    fontFamily: "Nunito"
    fontSize: 45
    lineHeight: 52
    fontWeight: 700
    letterSpacing: 0
  displaySmall:
    fontFamily: "Nunito"
    fontSize: 36
    lineHeight: 44
    fontWeight: 700
    letterSpacing: 0
  headlineLarge:
    fontFamily: "Nunito"
    fontSize: 32
    lineHeight: 40
    fontWeight: 700
    letterSpacing: 0
  headlineMedium:
    fontFamily: "Nunito"
    fontSize: 28
    lineHeight: 36
    fontWeight: 700
    letterSpacing: 0
  headlineSmall:
    fontFamily: "Nunito"
    fontSize: 24
    lineHeight: 32
    fontWeight: 700
    letterSpacing: 0
  titleLarge:
    fontFamily: "Nunito"
    fontSize: 22
    lineHeight: 28
    fontWeight: 700
    letterSpacing: 0
  titleMedium:
    fontFamily: "Nunito"
    fontSize: 16
    lineHeight: 24
    fontWeight: 700
    letterSpacing: 0
  titleSmall:
    fontFamily: "Nunito"
    fontSize: 14
    lineHeight: 20
    fontWeight: 700
    letterSpacing: 0
  bodyLarge:
    fontFamily: "Atkinson Hyperlegible"
    fontSize: 18
    lineHeight: 30
    fontWeight: 400
    letterSpacing: 0
  bodyMedium:
    fontFamily: "Atkinson Hyperlegible"
    fontSize: 16
    lineHeight: 26
    fontWeight: 400
    letterSpacing: 0
  bodySmall:
    fontFamily: "Atkinson Hyperlegible"
    fontSize: 14
    lineHeight: 22
    fontWeight: 400
    letterSpacing: 0
  labelLarge:
    fontFamily: "Atkinson Hyperlegible"
    fontSize: 14
    lineHeight: 20
    fontWeight: 700
    letterSpacing: 0
  labelMedium:
    fontFamily: "Atkinson Hyperlegible"
    fontSize: 12
    lineHeight: 16
    fontWeight: 700
    letterSpacing: 0
  labelSmall:
    fontFamily: "Atkinson Hyperlegible"
    fontSize: 11
    lineHeight: 16
    fontWeight: 700
    letterSpacing: 0
spacing:
  xs: 4
  sm: 8
  md: 16
  lg: 24
  xl: 32
shape:
  xs: 4
  sm: 8
  md: 12
  lg: 16
  xl: 28
  full: 999
elevation:
  level0: 0
  level1: 1
  level2: 3
  level3: 6
  level4: 8
  level5: 12
components:
  button:
    containerColor: "{colors.primary}"
    labelColor: "{colors.onPrimary}"
    shape: "{shape.full}"
    minHeight: 48
    typography: "{typography.labelLarge}"
  outlinedButton:
    containerColor: "transparent"
    labelColor: "{colors.primary}"
    outlineColor: "{colors.outline}"
    shape: "{shape.full}"
    minHeight: 48
    typography: "{typography.labelLarge}"
  textButton:
    containerColor: "transparent"
    labelColor: "{colors.primary}"
    shape: "{shape.full}"
    minHeight: 40
    typography: "{typography.labelLarge}"
  card:
    containerColor: "{colors.surfaceContainerLow}"
    contentColor: "{colors.onSurface}"
    shape: "{shape.md}"
    elevation: "{elevation.level1}"
  dialog:
    containerColor: "{colors.surfaceContainerHigh}"
    contentColor: "{colors.onSurface}"
    shape: "{shape.xl}"
    elevation: "{elevation.level3}"
  navigationBar:
    containerColor: "{colors.surfaceContainer}"
    activeColor: "{colors.secondaryContainer}"
    onActiveColor: "{colors.onSecondaryContainer}"
    inactiveColor: "{colors.onSurfaceVariant}"
  navigationRail:
    containerColor: "{colors.surface}"
    activeColor: "{colors.secondaryContainer}"
    onActiveColor: "{colors.onSecondaryContainer}"
    inactiveColor: "{colors.onSurfaceVariant}"
  topAppBar:
    containerColor: "{colors.surface}"
    titleColor: "{colors.onSurface}"
    scrolledContainerColor: "{colors.surfaceContainer}"
    typography: "{typography.titleLarge}"
  chip:
    containerColor: "{colors.surfaceContainerLow}"
    labelColor: "{colors.onSurfaceVariant}"
    selectedContainerColor: "{colors.secondaryContainer}"
    selectedLabelColor: "{colors.onSecondaryContainer}"
    shape: "{shape.sm}"
  textField:
    containerColor: "{colors.surfaceContainerHighest}"
    inputColor: "{colors.onSurface}"
    labelColor: "{colors.onSurfaceVariant}"
    focusedColor: "{colors.primary}"
    errorColor: "{colors.error}"
    shape: "{shape.sm}"
  switch:
    selectedTrackColor: "{colors.primary}"
    selectedThumbColor: "{colors.onPrimary}"
    unselectedTrackColor: "{colors.surfaceVariant}"
    unselectedThumbColor: "{colors.outline}"
  snackbar:
    containerColor: "{colors.inverseSurface}"
    contentColor: "{colors.inverseOnSurface}"
    actionColor: "{colors.inversePrimary}"
    shape: "{shape.sm}"
  tooltip:
    containerColor: "{colors.inverseSurface}"
    contentColor: "{colors.inverseOnSurface}"
    shape: "{shape.xs}"
    typography: "{typography.bodySmall}"
---

## Overview

Bedtime is a clean, geometric and minimal design system for children's story experiences. The interface should feel calm before it feels playful: clear surfaces, generous spacing, soft contrast and simple composition help parents read without strain and help children stay focused on the story.

The brand uses a light Material 3 scheme by default. Its personality comes from twilight blue, soft lavender and warm peach accents, not from decorative excess. Use geometry to organize content, rounded shapes to soften the mood and careful hierarchy to make each page feel like a quiet bedtime ritual.

## Colors

The primary color is a gentle twilight blue chosen for trust, sleepiness and narrative focus. Use it for primary actions, selected states, focused fields and the most important interactive elements. It should guide the reader through the experience without making the interface feel loud.

The secondary color is a muted lavender that supports navigation, filters, chips and calm emphasis. It adds a child-friendly softness while keeping the palette mature enough for parents. The tertiary color is a warm peach-brown used sparingly for story details, illustration-adjacent UI, progress highlights and gentle moments of delight.

Use surface roles to preserve the light, paper-like quality of the product. Prefer `surface`, `surfaceContainerLow` and `surfaceContainer` for reading areas. Reserve saturated containers such as `primaryContainer`, `secondaryContainer` and `tertiaryContainer` for meaningful states, selected items or short supporting panels.

## Typography

Titles use Nunito because its rounded geometric forms feel friendly without reducing clarity. Headlines should be short, calm and direct. Avoid theatrical title treatment; Bedtime should feel like a well-set children's book, not a poster.

Body text uses Atkinson Hyperlegible for comfortable reading by parents in low-light contexts. Story text should usually use `bodyLarge` with relaxed line height. Supporting interface copy can use `bodyMedium`; metadata, captions and compact labels can use `bodySmall` or label styles.

Maintain high contrast between text and background. Do not place long reading passages on tinted containers unless the contrast remains excellent and the line length stays comfortable.

## Layout

Layouts should be spacious, orderly and predictable. Use a simple grid, clear alignment and enough breathing room around reading content. The core reading experience should prioritize one dominant text column with calm supporting controls.

Use `spacing.md` as the default rhythm. Use `spacing.lg` and `spacing.xl` around story blocks, page transitions, bedtime routines and large navigation regions. Use `spacing.xs` and `spacing.sm` only inside compact controls or tightly related metadata.

For mobile screens, keep actions reachable and avoid crowding the story text. For tablet and desktop, widen the environment before widening the text column; readable line length matters more than filling space.

## Elevation & Depth

Depth should be subtle. Bedtime should feel soft and flat, with elevation used only to clarify hierarchy or temporary surfaces. Use `level0` for most page structure, `level1` for cards and quiet grouped content and `level3` for dialogs or modal surfaces.

Avoid dramatic shadows, layered panels or heavy contrast between surfaces. When a surface needs separation, prefer a small elevation shift, a slightly different surface container or a light outline.

## Shapes

Corners are rounded but controlled. Use `shape.sm` and `shape.md` for cards, chips and form fields. Use `shape.full` for buttons, switches and pill-shaped controls that should feel touch-friendly.

Use `shape.xl` for dialogs, story setup panels and larger restful containers. Avoid sharp corners in primary reading flows, but do not make every element pill-shaped; the geometry should stay clean and legible.

## Components

Buttons should be clear and tactile. Primary buttons use `primary` with `onPrimary`; secondary choices should prefer outlined or text buttons unless the action has equal importance. Keep labels short, concrete and easy to read aloud.

Cards are for individual story items, saved routines, reading preferences or repeated content. Do not nest cards inside cards. Use surface containers instead of heavy borders when grouping related settings.

Text fields should feel quiet and stable. Use the focused primary color only when the field is active. Error states should use the Material error roles and plain language that helps parents correct the issue quickly.

Navigation should remain minimal. Use selected containers to show where the reader is, and keep inactive states understated. Story controls should be icon-led when the meaning is familiar, with text reserved for commands that need clarity.

## Do's and Don'ts

Do use calm color, generous line height and simple hierarchy to support bedtime reading.

Do make the story text the visual center of the screen.

Do use lavender and peach as supporting accents, not as competing themes.

Do keep interactive targets large enough for tired hands and low-light use.

Don't use saturated backgrounds behind long passages of text.

Don't crowd controls around the reading area.

Don't rely on playful decoration where typography, spacing and illustration content should carry the experience.

Don't reduce contrast for the sake of softness; Bedtime must remain highly legible.
