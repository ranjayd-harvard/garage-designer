# Frequently Asked Questions (FAQ)

## General Questions

### What is this application?
A web-based 3D parking garage designer that lets you create, visualize, and manage parking structure layouts with support for multi-story garages, different spot types, and entrance/exit lanes.

### Who is this for?
- **Architects & Engineers**: Design parking structures
- **Property Developers**: Plan parking capacity
- **Parking Operators**: Visualize and optimize layouts
- **Students**: Learn 3D web development
- **Hobbyists**: Experiment with garage designs

### Is it free to use?
Yes! This is an open-source project. You can use, modify, and distribute it according to the MIT license.

### Do I need to install anything?
Just Node.js 18+ and MongoDB. Everything else is included in the npm packages.

## Technical Questions

### What technologies are used?

**Frontend:**
- Next.js 14 (React framework)
- React Three Fiber (3D rendering)
- TypeScript (type safety)
- Tailwind CSS (styling)

**Backend:**
- Next.js API Routes
- MongoDB (database)
- Mongoose (ODM)

**State Management:**
- Zustand

### Why Next.js instead of plain React?
- Built-in API routes (no separate backend needed)
- Server-side rendering for better SEO
- Optimized production builds
- Great developer experience
- File-based routing

### Why React Three Fiber over plain Three.js?
- Declarative 3D scene composition
- React-native component approach
- Automatic memory management
- Better integration with React ecosystem
- Easier to maintain

### Can I use a different database?
Yes! The MongoDB integration is modular. You could swap in:
- PostgreSQL with Prisma
- MySQL with Sequelize  
- Firebase
- Supabase

You'd need to modify the `/src/lib/` files.

### Does it work offline?
Not currently. Future roadmap includes:
- Progressive Web App (PWA)
- Local storage fallback
- Offline-first architecture

## Feature Questions

### Can I move spots after placing them?
Not in the current version. Phase 2 of the roadmap includes drag-and-drop functionality. Current workaround: Delete and recreate with new position.

### How do I position spots precisely?
Currently, spots are placed at origin (0,0,0). In Phase 2, you'll be able to:
- Drag spots in 3D space
- Enter exact coordinates
- Use snap-to-grid

### Can I save my designs?
Yes, through the API:
1. Ensure MongoDB is running
2. Click "Save" button
3. Garage saves to database
4. Use "Load" to retrieve

Note: UI for load/save list needs to be implemented (see roadmap).

### How many floors can I create?
No hard limit! However, performance may degrade with:
- 10+ floors
- 500+ total spots
- Complex lane configurations

Optimization improvements are in the roadmap.

### Can I export my design?
Not yet. Planned export formats:
- PDF floor plans
- DXF for CAD
- PNG/JPEG images
- 3D models (OBJ, FBX, GLTF)

### Can multiple people edit simultaneously?
No. Real-time collaboration is in Phase 6 of the roadmap. Current workaround: Share database, edit in turns.

### What spot types are supported?
- **Standard**: Regular parking (2.5m × 5m)
- **Compact**: Smaller vehicles (2.2m × 4.5m)
- **Handicap**: Accessible (3.6m × 5m with ♿ symbol)
- **EV Charging**: Electric vehicles (⚡ symbol)

Custom spot types can be added by modifying the types file.

## Usage Questions

### How do I change spot colors?
Edit `/tailwind.config.js`:

```javascript
colors: {
  'spot-available': '#10b981',  // green
  'spot-occupied': '#ef4444',   // red
  'spot-reserved': '#f59e0b',   // orange
}
```

### How do I add custom spot types?
1. Edit `/src/types/index.ts`:
```typescript
type: 'standard' | 'handicap' | 'ev-charging' | 'compact' | 'vip';
```

2. Update the form in `/src/components/PropertiesPanel.tsx`
3. Add rendering logic in `/src/components/garage/ParkingSpotMesh.tsx`

### Camera controls aren't working?
Try:
- Different mouse/trackpad
- Update graphics drivers
- Try different browser
- Check browser console for errors

Standard controls:
- **Left-click drag**: Rotate
- **Right-click drag**: Pan
- **Scroll**: Zoom

### The 3D view is black/empty?
Possible causes:
1. **WebGL not enabled**: Enable in browser settings
2. **Outdated browser**: Update to latest version
3. **GPU issues**: Try different browser
4. **Loading delay**: Wait a few seconds

Check browser console (F12) for errors.

### Performance is slow?
Try:
- Reduce number of spots on screen
- Lower number of floors
- Simplify lane configurations
- Use faster device
- Close other browser tabs

Future optimizations coming in Phase 10.

## Development Questions

### How do I contribute?
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write tests (future)
5. Submit pull request
6. Update documentation

### Where do I report bugs?
- GitHub Issues (when repository is public)
- Email maintainers
- Community forum (future)

### Can I use this commercially?
Yes! MIT license allows commercial use. Attribution appreciated but not required.

### How do I add a new feature?
1. Check roadmap to avoid duplicates
2. Create feature branch
3. Implement feature
4. Test thoroughly
5. Update relevant documentation
6. Submit PR with explanation

### Where should new components go?

```
src/components/
├── garage/          # 3D-specific components
├── ui/              # Reusable UI components
├── [Feature]*.tsx   # Top-level feature components
```

### How do I run tests?
Tests are not yet implemented. Planned:
```bash
npm run test        # Unit tests
npm run test:e2e    # End-to-end tests
npm run test:watch  # Watch mode
```

## Database Questions

### Do I need MongoDB Atlas?
No! You can use:
- Local MongoDB installation
- MongoDB Atlas (cloud, free tier)
- Docker container
- Any MongoDB-compatible database

### How do I backup my designs?
**Manual backup:**
```bash
mongodump --db parking-garage --out ./backup
```

**Restore:**
```bash
mongorestore --db parking-garage ./backup/parking-garage
```

**Programmatic:**
Use the API to export all garages to JSON.

### What if my database crashes?
Without backups, data is lost. Best practices:
- Regular backups (daily recommended)
- Use MongoDB Atlas with automatic backups
- Enable MongoDB replication
- Export important designs

### Can I host this myself?
Yes! Deploy to:
- Vercel (easiest, free tier)
- AWS
- Google Cloud
- Digital Ocean
- Your own server

See ARCHITECTURE.md for deployment details.

## Troubleshooting

### "Cannot connect to MongoDB"
**Causes:**
- MongoDB not running
- Wrong connection string
- Network/firewall issues

**Solutions:**
1. Check MongoDB is running: `mongosh`
2. Verify `.env.local` has correct `MONGODB_URI`
3. Check firewall allows connection
4. Try `127.0.0.1` instead of `localhost`

### "Module not found" errors
**Solutions:**
```bash
# Delete and reinstall
rm -rf node_modules
rm package-lock.json
npm install

# Or just reinstall
npm install
```

### Build fails
**Common causes:**
- TypeScript errors
- Missing dependencies
- Syntax errors

**Solutions:**
1. Check error message carefully
2. Fix TypeScript errors
3. Run `npm install`
4. Clear Next.js cache: `rm -rf .next`

### Spots not visible
**Causes:**
- Wrong floor selected
- Spots off-screen
- Rendering issue

**Solutions:**
1. Check current floor number
2. Reset camera: Refresh page
3. Check browser console
4. Verify spots exist in state

### UI looks broken
**Causes:**
- Tailwind not loaded
- CSS conflicts
- Browser cache

**Solutions:**
1. Hard refresh: Ctrl+Shift+R
2. Clear browser cache
3. Rebuild: `npm run build`
4. Check console for CSS errors

## Best Practices

### Organizing Large Garages
- Use descriptive spot IDs
- Group similar spot types
- Plan lane flow before adding spots
- Add floors as needed
- Save frequently

### Performance Tips
- Don't exceed 300-400 spots
- Limit to 5-6 floors
- Simplify complex geometries
- Close unused browser tabs
- Use production build for better performance

### Design Recommendations
- **Handicap spots**: 2-5% of total
- **EV charging**: 10-15% (growing)
- **Compact spots**: 20-30% if allowed
- **Lane width**: 3-4m for one-way, 6-7m for two-way
- **Floor height**: 3m minimum

## Future Features

### When is [feature] coming?
Check `ROADMAP.md` for planned features and timelines. Current priorities:
1. Drag-and-drop (Phase 2)
2. Analytics (Phase 3)
3. Multi-user (Phase 6)

### Can I request a feature?
Yes! Methods:
- GitHub Issues (future)
- Direct email
- Community discussion

### How can I help?
Ways to contribute:
- Write code
- Report bugs
- Improve documentation
- Create tutorials
- Test features
- Spread the word

## Getting Help

### Documentation Resources
- **README.md**: Main documentation
- **SETUP.md**: Installation guide
- **TUTORIAL.md**: Step-by-step guide
- **ARCHITECTURE.md**: Technical deep-dive
- **ROADMAP.md**: Future plans
- **This FAQ**: Common questions

### Still Need Help?

1. **Search this FAQ** (Ctrl+F)
2. **Check documentation** (above)
3. **Console errors**: F12, check Console tab
4. **GitHub Issues**: Report bugs
5. **Community**: Forums (future)
6. **Email**: Maintainers

### Before Asking for Help

Please provide:
- What you're trying to do
- What you expected to happen
- What actually happened
- Error messages (full text)
- Browser and OS version
- Steps to reproduce

This helps us help you faster!

---

**Don't see your question?** Open an issue or contribute to this FAQ!
