I. General Principles

Logic in Hooks, UI in Components

All business logic, state management (with Zustand), API calls, and side effects must be handled within custom hooks (e.g., useUserProfile.ts).
React components (.tsx files) should be primarily for presentation. Their role is to render UI elements and call functions provided by the hook.

Prioritize Composition with Material-UI

Do not build basic elements like buttons or text fields from scratch. Always use and compose components from the Material-UI library as your foundation.

One Feature, One Folder

Every distinct piece of application functionality (e.g., user profile, product search, shopping cart) must be encapsulated within its own directory under /features.


II. Rules for components/layout
Layout Governs Structure, Not Content
Layout components (Header, Sidebar, PageWrapper) define where content goes, not what the content is. They arrange the major sections of the UI.
They should use MUI's Grid, Stack, Container, Box, and AppBar extensively.

III. Rules for features/[FeatureName]
Features Must Be Self-Contained

A feature folder should contain everything it needs to function: its own components, hooks, and type definitions. A feature should be able to operate independently.

Feature Components Consume Feature Hooks

Components inside a feature (e.g., /features/UserProfile/components/UserProfileCard.tsx) should get their data and functions from the feature's own hook (useUserProfile.ts).
Minimize Direct Cross-Feature Communication

One feature should not import components or hooks directly from another feature's folder.
If two features need to share state, elevate that state to a shared context or a global Zustand store that is imported by both features' hooks.
A Feature's index.ts is its Public API

Each feature folder should have an index.ts file that exports only the main component(s) needed by the pages. This hides the internal complexity of the feature from the rest of the app.

IV. Rules for pages
Pages Are for Assembly Only

The only responsibility of a page component is to import components from /layout and /features and arrange them.
A page component represents a route in your application.
Pages Should Contain No Logic or State

A page should not define its own state or business logic. All logic is handled within the feature hooks that the page's components use internally.
VI. Rules for State Management & Data Flow
State Belongs to the Feature

Local UI state (like if a modal is open) can live in a component.
Business state (like user data, product lists) must live within a feature's Zustand hook.
Side Effects (API Calls) Live in Hooks

All asynchronous operations like fetching or submitting data must be defined as functions inside a hook. The component will call these functions.
This keeps your UI free of side effects and makes your logic easy to test.
Use Zustand for Shared and Server State

Zustand is the designated tool for managing state that needs to be shared across features or for caching data fetched from the server. Initialize your stores inside your custom hooks.