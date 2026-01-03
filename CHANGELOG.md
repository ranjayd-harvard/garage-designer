# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-12-31

### Added
- Initial release of Parking Garage Designer
- 2D top-down orthographic view for precise layout design
- Multi-floor garage support with floor navigation
- 15 object types (parking spots, lanes, infrastructure)
- Drag-and-drop interface with rotation and sizing controls
- Auto-generated unique labels (S-001, L-001, K-001 format)
- MongoDB integration for saving/loading garages
- Copy & paste functionality for objects
- Boundary constraints to keep objects within garage bounds
- Garage name editing in real-time
- Sample database seeding script with 3 realistic garages
- Garage selector dropdown for easy switching
- Object palette with categorized items
- Properties panel with statistics and controls
- Canvas size customization (50m-500m)

### Features
- **Parking Spots**: Standard, Compact, Handicap, EV Charging
- **Traffic Flow**: Entrance, Exit, Two-Way lanes, Internal roads
- **Infrastructure**: Kiosks, Cameras, Speed Bumps, Stairs, Elevators
- **Controls**: 90° quick-rotate, manual rotation input, width/length adjustment
- **Floor Management**: Add/remove floors, navigate with +/- buttons
- **State Management**: Zustand store with persistent MongoDB backend
- **UI**: Clean Lucidchart-style interface with Tailwind CSS

### Technical
- Built with Next.js 14 (App Router)
- TypeScript for type safety
- React Three Fiber for 3D rendering
- MongoDB + Mongoose for data persistence
- Responsive design with Tailwind CSS

## [Unreleased]

### Planned
- Polygon floor shapes (non-rectangular)
- Export to PDF/PNG
- 3D view toggle
- Undo/redo functionality
- Keyboard shortcuts
- Multi-select objects
- Alignment tools (distribute, align)
- Templates gallery
- Collaborative editing
- Mobile optimization

---

## Version History

**[1.0.0]** - 2024-12-31
- Initial public release
