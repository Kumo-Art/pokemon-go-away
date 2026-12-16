# Pokemon Go Away

Pest removal, same day.

## Getting started

1. Unzip this folder somewhere you will find it again.
2. Open the folder in VS Code.
3. In the terminal, run `npm install`.
4. Run `npm run dev` and open the address it prints.

The list of pests comes from a public API. Nothing in here is finished.



## async components
- As of now, only server components can be async
- `await` goes straight in the component body. No `useEffect`, no `useState`


## Server to client
- A server component can fetch and hand the result down as a prop

## loading.tsx
- The file name is fixed. Next.js looks for it next to the page
- Shown while the page is still waiting for its data



## Dynamic Routes
- A folder in Brackets, `[name]`, matches anything in that spot. This is a Dynamic route
- The matched part arrives in `params`, under the same word that is in the brackets
- `params` is a Promise. Await it before accessing it


## Group Folders
- (pages) folder inside app folder is for grouping pages without creating a bunch of folders