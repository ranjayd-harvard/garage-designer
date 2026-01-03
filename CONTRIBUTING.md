# Contributing to Parking Garage Designer

First off, thank you for considering contributing to Parking Garage Designer! It's people like you that make this tool better for everyone.

## Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the existing issues to avoid duplicates. When you create a bug report, include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps to reproduce the problem**
- **Provide specific examples** (screenshots, code snippets)
- **Describe the behavior you observed** and what you expected
- **Include your environment details** (OS, Node version, browser)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion:

- **Use a clear and descriptive title**
- **Provide a detailed description of the suggested enhancement**
- **Explain why this enhancement would be useful**
- **Include mockups or examples if applicable**

### Pull Requests

1. **Fork the repo** and create your branch from `main`
2. **Install dependencies**: `npm install`
3. **Make your changes** following our coding standards
4. **Test your changes** thoroughly
5. **Update documentation** if needed
6. **Commit with clear messages** following conventional commits
7. **Push to your fork** and submit a pull request

#### Pull Request Guidelines

- Follow the existing code style (TypeScript, Tailwind CSS)
- Write clear, descriptive commit messages
- Update the README.md if you change functionality
- Add tests if applicable
- Ensure the build passes: `npm run build`
- Keep PRs focused - one feature or fix per PR

## Development Setup

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/parking-garage-designer.git
cd parking-garage-designer

# Install dependencies
npm install

# Set up environment
cp .env.local.example .env.local
# Edit .env.local with your MongoDB URI

# Seed database
npm run seed

# Start development server
npm run dev
```

## Coding Standards

### TypeScript
- Use TypeScript for all new files
- Define proper types/interfaces
- Avoid `any` when possible

### React Components
- Use functional components with hooks
- Keep components focused and small
- Extract reusable logic into custom hooks

### Styling
- Use Tailwind CSS utility classes
- Follow mobile-first approach
- Maintain consistent spacing (4px grid)

### State Management
- Use Zustand store for global state
- Keep local state in components when appropriate
- Don't duplicate state unnecessarily

### File Organization
```
src/
├── app/           # Next.js pages and API routes
├── components/    # React components
├── lib/          # Utilities and helpers
├── store/        # State management
└── types/        # TypeScript types
```

## Commit Message Format

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

**Examples:**
```
feat(objects): add polygon floor support
fix(dragging): constrain objects within bounds
docs(readme): update installation instructions
```

## Testing

Before submitting a PR, ensure:

- [ ] The app builds without errors: `npm run build`
- [ ] ESLint passes: `npm run lint`
- [ ] All existing features still work
- [ ] New features are tested manually
- [ ] Database seeding works: `npm run seed`

## Project Structure

### Key Files

- `src/app/page.tsx` - Main application page
- `src/components/GarageViewer.tsx` - 3D canvas component
- `src/components/ObjectPalette.tsx` - Object selection panel
- `src/store/garageStore.ts` - Global state management
- `src/lib/models.ts` - MongoDB schemas

### Adding New Object Types

1. Update `src/types/index.ts` with new type
2. Add to `src/components/ObjectPalette.tsx`
3. Create mesh component in `src/components/garage/`
4. Update store actions if needed
5. Update seed script with examples

## Questions?

Feel free to open an issue with your question, or reach out to the maintainers.

## Recognition

Contributors will be recognized in our README.md. Thank you for your contributions!
