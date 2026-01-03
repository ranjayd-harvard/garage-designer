# Quick Start Tutorial

## Your First Parking Garage in 5 Minutes

This tutorial will walk you through creating your first parking garage design.

## Step 1: Start the Application (1 min)

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open http://localhost:3000 in your browser.

You should see:
- A header with "3D Parking Garage Designer"
- A toolbar on the left with tool icons
- A 3D viewport in the center with a grid
- A properties panel on the right
- A status bar at the bottom

## Step 2: Add Your First Parking Spot (1 min)

1. **Click the square icon** (□) in the left toolbar
   - This activates "Add Spot" mode
   - The right panel shows spot configuration options

2. **Configure the spot**:
   - Type: Keep as "Standard"
   - Width: 2.5m (default)
   - Length: 5m (default)
   - Rotation: 0 degrees

3. **Click "Add Spot" button**
   - A green parking spot appears in the 3D view
   - It's placed at the origin (0, 0, 0)

🎉 **Congratulations!** You've added your first parking spot!

## Step 3: Add More Spots (1 min)

Let's add a few more spots with different types:

1. **Add a Handicap Spot**:
   - Keep "Add Spot" mode active
   - Change Type to "Handicap"
   - Click "Add Spot"
   - Notice the ♿ symbol on the spot

2. **Add an EV Charging Spot**:
   - Change Type to "EV Charging"
   - Click "Add Spot"
   - Notice the ⚡ symbol

3. **Add a Rotated Spot**:
   - Change Rotation to 90
   - Click "Add Spot"
   - This spot is perpendicular to others

**Current limitation**: All spots are added at the origin (0,0,0). In Phase 2, you'll be able to drag them to position. For now, imagine them positioned correctly!

## Step 4: Add Entrance and Exit Lanes (1 min)

1. **Click the arrow icon** (→) in the left toolbar
   - This activates "Add Lane" mode

2. **Add an entrance lane**:
   - Type: "Entrance" (default)
   - Width: 4m
   - Length: 10m
   - Click "Add Lane"
   - A blue lane appears with "↓ ENTRANCE" label

3. **Add an exit lane**:
   - Change Type to "Exit"
   - Click "Add Lane"
   - A pink lane appears with "↑ EXIT" label

## Step 5: Explore Multi-Story Features (1 min)

1. **Add a second floor**:
   - Find the layers icon (⊞) at the bottom of the toolbar
   - Click the icon with the plus sign
   - Notice the floor counter changes

2. **Navigate between floors**:
   - Use the + and - buttons next to the floor number
   - The 3D view updates to show the current floor
   - The "Floor: X / Y" indicator updates

3. **Add spots to the new floor**:
   - Make sure you're on floor 2
   - Switch back to "Add Spot" mode
   - Add a few spots
   - Switch back to floor 1 to see your original spots

## Step 6: Interact with the 3D View

### Camera Controls:

- **Rotate**: Click and drag
- **Zoom**: Scroll wheel or pinch
- **Pan**: Right-click and drag (or Ctrl+Click on Mac)

### Try these:

1. **Rotate around** to see the garage from all angles
2. **Zoom in** to see spot details (ID labels, symbols)
3. **Zoom out** to see the full layout

## Step 7: Select and Edit Objects

1. **Switch to View mode**:
   - Click the cursor icon (⌖) in the toolbar

2. **Select a spot**:
   - Click on any parking spot in the 3D view
   - It turns orange (selected state)
   - The properties panel shows spot details

3. **Change spot status**:
   - With a spot selected, find the "Status" dropdown
   - Change it to "Occupied"
   - The spot turns red
   - Try "Reserved" - it turns orange

## Understanding the Interface

### Left Toolbar
- **Cursor** (⌖): View mode - select objects
- **Square** (□): Add parking spots
- **Arrow** (→): Add lanes
- **Trash** (🗑): Delete mode (select then click objects)
- **Layers** (⊞): Floor navigation
- **Plus** (+): Add new floor

### Right Panel (Properties)
Changes based on selected mode:
- **View Mode**: Shows garage statistics and selected object properties
- **Add Spot Mode**: Spot configuration form
- **Add Lane Mode**: Lane configuration form

### Status Bar (Bottom)
Shows:
- Number of floors
- Total parking spots
- Total lanes
- Current status

## Tips for Your First Design

### 1. Plan Before Building
Think about:
- How many floors do you need?
- What's the mix of spot types?
- Where should entrances/exits be?

### 2. Use Spot Types Strategically
- **Standard**: Most common, regular cars
- **Compact**: Smaller vehicles, saves space
- **Handicap**: Accessibility (required by law)
- **EV Charging**: Future-proof your garage

### 3. Lane Placement
- Entrance lanes near main road access
- Exit lanes toward main road
- Consider traffic flow patterns
- Multiple lanes reduce congestion

### 4. Multi-Story Planning
- Ground floor: Quick access, handicap spots
- Upper floors: Standard parking
- Top floor: Could be open-air in some designs

## Common First-Timer Mistakes

### ❌ Forgetting Which Floor You're On
Always check the floor indicator before adding spots!

### ❌ Adding Too Many Spots at Origin
Since drag-and-drop isn't implemented yet, spots stack at (0,0,0). This is okay for testing!

### ❌ Not Saving Your Work
Remember to click "Save" (though full persistence needs MongoDB setup).

### ❌ Wrong Mode Selected
Make sure you're in the right mode (view/add-spot/add-lane) for what you want to do.

## What You've Learned

After this tutorial, you can:
- ✅ Navigate the 3D interface
- ✅ Add parking spots of different types
- ✅ Create entrance and exit lanes
- ✅ Manage multiple floors
- ✅ Select and edit objects
- ✅ Change spot statuses

## Next Steps

### Beginner Projects

1. **Small Lot Design** (15 mins)
   - Single floor, 20 spots
   - 2 handicap spots
   - 1 entrance, 1 exit
   - Mix of standard and compact

2. **Two-Story Garage** (30 mins)
   - Ground floor: 30 spots + handicap
   - Second floor: 40 spots
   - Multiple entrance/exit lanes

3. **EV-Ready Complex** (45 mins)
   - 3 floors
   - 10% EV charging spots
   - Future expansion area

### Advanced Learning

- Read `ARCHITECTURE.md` for system design
- Check `ROADMAP.md` for upcoming features
- Explore the codebase in `src/`
- Try modifying spot colors in `tailwind.config.js`

## Need Help?

### Resources
- Main README.md for full documentation
- SETUP.md for installation issues
- ARCHITECTURE.md for technical details

### Troubleshooting
- Can't see spots? Check browser console (F12)
- Black screen? WebGL might not be enabled
- Slow performance? Try reducing number of objects

## Share Your Creation!

Once you've designed a garage:
1. Take a screenshot of the 3D view
2. Note your design stats (floors, spots, lanes)
3. Share with the community!

**Happy Designing! 🚗 🏢**
