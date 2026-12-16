# MI4ME

## Project Specification & Development Guide

**Name:** MI4ME  
**Name meaning:** “make it for(4) me”  
**Version:** 1.0  
**Project type:** Web-based batch image processing tool

---

## 1. Project Overview

### 1.1 Project Concept

MI4ME is a web-based image post-processing tool for students, designers, and architectural visualization workflows.

Its purpose is to simplify repetitive image editing tasks that designers usually perform manually in Photoshop. Users can upload multiple images, select individual images or image groups, apply editing settings simultaneously, preview the results, and export all processed images together.

The application focuses on batch image processing rather than traditional single-image editing.

### 1.2 Core Concept

> “One Workspace. Multiple Images. One Workflow.”

MI4ME transforms repetitive image post-processing into a streamlined workflow. Instead of opening and editing each image individually, users can manage an entire collection of images within one workspace.

### 1.3 Target Users

- Industrial design students
- Architectural and environmental design students
- Product designers
- Interior designers
- Presentation and portfolio creators

### 1.4 Main Use Cases

1. Adjust brightness and color temperature across multiple architectural renders.
2. Resize multiple images to consistent dimensions.
3. Convert multiple images to a consistent file format.
4. Apply identical color adjustments to a collection of product renders.
5. Prepare images for PowerPoint presentations and design boards.
6. Export processed images as a single ZIP archive.

---

## 2. Design Principles

### 2.1 Figma-Inspired Interface

Use Figma as the primary reference for workspace organization and interaction patterns. Adapt its efficient workspace structure without directly copying its interface.

The interface should have five main sections:

#### A. Top Toolbar

- Project name
- Undo / Redo
- Import Images
- Save Project
- Export All

#### B. Left Sidebar: Layers

- Uploaded image list
- Image thumbnails
- Filename management
- Individual image selection
- Multiple image selection
- Image deletion
- Image ordering

#### C. Center Workspace: Canvas

- Large image preview
- Zoom in / Zoom out
- Fit to screen
- Original / Edited comparison
- Selected image preview

#### D. Right Sidebar: Properties

Organize editing controls into collapsible sections.

**Image Size**

- Width
- Height
- Lock Aspect Ratio
- Resolution
- Resize Mode

**Image Adjustments**

- Brightness
- Contrast
- Saturation
- Color Temperature
- Sharpness

**Image Format**

- PNG
- JPG
- WebP
- Export Quality

#### E. Bottom Panel: Batch Manager

- Image thumbnail strip
- Selection status
- Total image count
- Processing status
- Individual processing status
- Export progress

---

## 3. Core Features

### 3.1 Image Import

Users can import multiple images simultaneously.

Requirements:

- Drag and drop support
- File selection dialog
- Multiple file upload
- Thumbnail generation
- Original filename preservation
- Support JPG, JPEG, PNG, and WebP

### 3.2 Image Selection

Support three selection modes:

1. Single Selection
2. Multiple Selection
3. Select All

The right properties panel must clearly indicate whether editing settings affect one image, selected images, or all images.

### 3.3 Image Resizing

Requirements:

- Width and height input
- Aspect ratio lock
- Preset aspect ratios: 16:9, 4:3, 1:1, 3:2
- Custom dimensions
- Resize multiple images simultaneously
- Preserve original aspect ratio when requested

Clearly distinguish resizing from cropping. Resizing changes pixel dimensions; cropping changes the visible image area.

### 3.4 Image Adjustments

Provide real-time editing controls for:

- Brightness
- Contrast
- Saturation
- Color Temperature
- Sharpness

Requirements:

- Slider controls
- Numeric input where appropriate
- Reset individual adjustment
- Reset all adjustments
- Live preview
- Apply to selected images
- Apply to all images

### 3.5 Non-Destructive Editing

This is a fundamental architectural requirement.

- Never overwrite original image data during editing.
- Store editing parameters separately from original image files.
- Generate previews from the original image and current editing parameters.
- Let users reset adjustments or return to the original image at any time.

### 3.6 Before / After Comparison

Provide a comparison mode for the original and edited image. A horizontal split comparison or toggle mode is acceptable.

### 3.7 Batch Processing

Batch processing is the central feature of the application.

Users can:

- Apply identical settings to all images.
- Apply settings only to selected images.
- Adjust individual images independently.
- Process all images using a common export configuration.

When multiple images are selected, the properties panel must communicate that changes affect the selected group.

### 3.8 Export

Requirements:

- Export individual images
- Export selected images
- Export all images
- Export as ZIP
- Select output format
- Select output dimensions
- JPG quality control
- Preserve original filenames where possible
- Show processing progress

Original files must remain unchanged.

---

## 4. User Workflow

The primary workflow should be:

**Step 01 — Import**  
Upload multiple images using drag and drop or file selection.

**Step 02 — Organize**  
Review thumbnails, rename files, reorder images, and select target images.

**Step 03 — Edit**  
Adjust image dimensions, brightness, contrast, saturation, and color temperature.

**Step 04 — Apply**  
Apply editing parameters to selected images or the entire collection.

**Step 05 — Preview**  
Review processed images and compare them with their originals.

**Step 06 — Export**  
Choose output format and resolution, then download individual images or a ZIP archive.

Keep the workflow simple and predictable.

---

## 5. Technical Architecture

### 5.1 Recommended Stack

- **Frontend:** React, TypeScript, Vite
- **Styling:** Tailwind CSS
- **State management:** Zustand
- **Image processing:** Canvas API, OffscreenCanvas where supported, Web Workers for intensive processing
- **Export:** JSZip
- **Backend:** Not required for the initial MVP

Image processing should primarily happen locally in the browser.

### 5.2 Architecture Principles

Separate the following concerns:

1. Original image storage
2. Image metadata
3. Editing parameters
4. Preview rendering
5. Export processing

Each image should have an independent editing state. Shared batch settings should be applied to selected image states without destroying individual editing capabilities.

### 5.3 Suggested Data Structure

Each image should contain:

- id
- originalFile
- originalUrl
- filename
- width
- height
- selected
- editingSettings
- processingStatus

Editing settings should contain:

- brightness
- contrast
- saturation
- temperature
- sharpness
- targetWidth
- targetHeight
- aspectRatioLocked
- outputFormat
- outputQuality

Use appropriate object URLs and clean them up when images are removed or the project is closed.

### 5.4 Performance

Optimize the application for multiple high-resolution images.

Requirements:

- Avoid unnecessary full-resolution preview rendering.
- Generate optimized thumbnails.
- Process exports asynchronously.
- Use Web Workers when appropriate.
- Prevent the UI from freezing during batch processing.
- Display processing progress.
- Handle failed image processing gracefully.
- Do not load every full-resolution image into the preview canvas simultaneously.

---

## 6. Development Phases

### Phase 1 — Workspace Foundation

Build:

- Main application layout
- Top toolbar
- Left image panel
- Center canvas
- Right properties panel
- Bottom batch panel
- Image upload functionality
- Thumbnail generation

**Goal:** A fully functional workspace with imported images.

### Phase 2 — Core Image Editing

Build:

- Image preview
- Brightness adjustment
- Contrast adjustment
- Saturation adjustment
- Color temperature adjustment
- Image resizing
- Aspect ratio lock
- Reset functionality

**Goal:** Users can edit individual images.

### Phase 3 — Batch Editing

Build:

- Multiple image selection
- Select all
- Apply settings to selected images
- Apply settings to all images
- Individual image editing state
- Before / After comparison

**Goal:** Users can efficiently process image collections.

### Phase 4 — Export

Build:

- PNG export
- JPG export
- WebP export
- Custom dimensions
- ZIP export
- Export progress indicator

**Goal:** Complete the core product workflow.

### Phase 5 — Workflow Improvements

Build:

- Preset management
- Undo / Redo
- Improved image organization
- Project persistence
- UI refinements

**Goal:** Make the application comfortable for repeated professional use.

---

## 7. Future Features (Not MVP)

Do not implement these features during the initial development phase. Keep the architecture flexible enough to support them later.

### AI Image Post-Processing

- **Sky Replacement:** Replace the sky in architectural renders.
- **Background Replacement:** Change the background of product renders and presentation images.
- **Environment Editing:** Modify surrounding landscapes, vegetation, and environmental elements.
- **AI Image Enhancement:** Improve image resolution and visual details.
- **Atmosphere Adjustment:** Change lighting, weather, and overall visual atmosphere.

For architectural visualization, preserving the original building geometry, camera angle, windows, facade, and composition is extremely important. AI editing should support selective region editing and original-image preservation.

---

## 8. UI / UX Requirements

The application should feel like a professional desktop design tool.

**Design direction**

- Minimal
- Modern
- Functional
- Desktop-first
- Figma-inspired workspace
- Neutral color palette
- Compact but readable controls

**Avoid**

- Excessive gradients
- Unnecessary animations
- Oversized buttons
- Decorative cards everywhere
- Mobile-first layouts that compromise desktop workflows

**Prioritize**

- Efficient image selection
- Clear editing controls
- Immediate visual feedback
- Consistent spacing
- Predictable interactions
- Fast batch operations

---

## 9. Codex Development Instructions

Before implementing the application:

1. Review this entire project specification.
2. Create a clear component architecture.
3. Establish the image data model.
4. Separate image processing logic from UI components.
5. Define how batch settings interact with individual image settings.

Development rules:

- Use TypeScript.
- Write reusable components.
- Avoid putting all application logic into one component.
- Keep original image files untouched.
- Use non-destructive editing.
- Ensure all visible controls have working functionality.
- Avoid placeholder buttons that do nothing.
- Test image processing with multiple images.
- Handle errors and invalid image files.
- Prioritize a working MVP over unnecessary complexity.

Implement the application incrementally. Do not attempt to implement every feature at once.

Start with Phase 1 and verify that the workspace and image upload workflow work correctly before moving to Phase 2.

At the end of each phase:

- Explain what was implemented.
- List modified files.
- Identify unfinished features.
- Report known issues.
- Verify the functionality before proceeding.

### First instruction to Codex

Read PROJECT_SPEC.md completely before writing any code.

I want to develop MI4ME incrementally, following the development phases described in the specification.

For now, focus ONLY on Phase 1: Workspace Foundation.

First, analyze the requirements and propose a clean component architecture and folder structure.

Then implement the main workspace layout, including the top toolbar, left image management panel, center preview canvas, right properties panel, and bottom batch manager.

Implement functional multi-image uploading with drag-and-drop support and thumbnail previews.

Do not implement image editing or AI features yet.

Prioritize a polished, Figma-inspired desktop interface with working interactions rather than a static mockup.

After implementation, explain the project structure and summarize the completed functionality.

---

## 10. Product Success Criteria

The MVP is successful when a user can:

1. Upload at least 10 images simultaneously.
2. Select multiple images.
3. Resize images to consistent dimensions.
4. Adjust brightness and color settings.
5. Apply identical settings to multiple images.
6. Preview the results.
7. Export all processed images as a ZIP file.
8. Preserve all original images.

The ultimate goal is to reduce repetitive image post-processing work and provide a streamlined workflow specifically for designers.

---

## Product Priorities

Keep these three priorities central throughout development:

1. **Interface quality:** The app should feel natural to use like a real design program.
2. **Batch workflow:** Working with multiple images should be clearly faster than editing them individually.
3. **Original preservation:** Repeated editing must never damage the original images.

These priorities should guide MI4ME from a simple image editing site into a standalone tool that designers can use in real workflows.

---

## How to Use This Specification

1. Create or open a project folder for MI4ME.
2. Save this document as PROJECT_SPEC.md in that project folder.
3. Open the folder as a project in Codex.
4. Give Codex the “First instruction to Codex” above.

