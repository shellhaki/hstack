// Package hstack embeds the skills, sub-agent definitions and model list so the CLI can
// install them without cloning the repository.
package hstack

import "embed"

// The all: line is needed for the Blender tools: a plain pattern skips files that start with "_".
//
//go:embed skills agents models
//go:embed all:skills/hstack-blender/third_party
var Assets embed.FS
