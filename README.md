# Basic Controls

Basic Controls is a Modue plugin that provides a collection of simple, ready-to-use controls for building clear and practical layouts.

## Features

- **Static LED:** Assign one or more fixed LED colors to a control.
- **Label / button 1x2:** Display configurable text inside a 1x2 control. The label, text size, and text color can be adjusted.
- **Layout helpers:** Additional basic elements such as spacers and standalone buttons are planned for future releases.

The goal of this plugin is to cover the standard controls that are useful in almost every Modue setup, while keeping the controls lightweight and easy to configure.

## Requirements

- [Node.js](https://nodejs.org/) with npm
- A compatible version of Modue

For most users, installing Node.js is only required when building or modifying the plugin from source. You do not need to change the source code to use a packaged release.

## Installation

Install the plugin package through Modue's plugin management interface. If you are using a package created by this repository, upload the generated `.tgz` file as a private plugin.

## Build from source

Clone or download this repository, open a terminal in the project directory, and install the development dependencies:

```sh
npm install
```

Available npm scripts:

```sh
npm run typecheck  # Check TypeScript types
npm run build      # Build the plugin into dist/
npm run check      # Validate the plugin package
npm run package    # Typecheck, build, validate, and create an npm package
```

The recommended command for creating a release package is:

```sh
npm run package
```

This creates a file such as `basic-controls-0.1.0.tgz`, which can be installed through Modue's private plugin upload.

## Development

Plugin code is located in `src/`, while custom UI widgets are stored in `ui/`. Before submitting a change, run `npm run package` to verify that the plugin typechecks, builds, passes the Modue package checks, and produces a valid package.

## Feedback and issues

Feature requests and bug reports are welcome. Please create an issue whenever you find a defect or have an improvement idea. Include clear reproduction steps, expected behavior, and your Modue and Node.js versions where relevant.

## License

GPL-3.0
