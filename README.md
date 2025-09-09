# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

# A multi-page sign up process

## Objective

Using React/Typscript, design and build a mostly _(it prints to console at the end instead of sending an API call)_ functional multi-page sign up process flow.

You're welcome to take as long as you like but the idea is for this challenge to take no more than a few hours.

## Requirements

- [ ] The form needs to ask the user for the following information (broken into multiple "pages") and validate it:
   - email
   - password
   - name
   - organisation name
   - organisation size
   - organisation use case/category
   - user role
   - initial team members to invite
   - One of three different pricing plan options
   - accepting terms and conditions
   - adding to mailing list
- [ ] The user is shown a summary of their choices before submitting
- [ ] The form should respect the browsers light/dark preference.
- [ ] Form prints to the console when submitting.

The specifics are up to you to demonstrate your decision making.

## Submission

Create a repository on GitHub with your completed submission.

Once your repository is ready, add @ckortekaas and @nathanhoad and let us know via email that you've completed the challenge.

## Notes

Design remains fairly simple but consistent, but supports dark/light themes.
Form fields could be added or removed without to much further effort, and there's opportunity to build custom inputs as needed - though types needs tweaking to get a good dev experience.

Some library choices:
- react-hook-form for managing errors states of the fields
- tailwindcss & @headlessui/react to provide some smoothly working inputs with a11y built in - these integrated with react-hook-form without too much effort
- vite as a modern & fast bundler & dev server with hot reloading - could add vitest and use the same config for running unittest (@testing-library/react preferred)
