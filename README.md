# Pocket Monster Search

A lightweight, single-page React application that allows users to search for Pocket Monsters by name and view their sprite and weight.

Built using Vite, React, and the open-source PokeAPI.

## How to Install and Run Locally

- Install [Node.js](https://nodejs.org/)
- Clone or Zip the repo
- Open your terminal at the root of the local repo
- Run the following commads in your terminal
```npm install```
```npm run dev```
- navigate to the dislpayed port in your local browser

## Architectural choices and Error Handling

- The AbortController allows the app to avoid implementing a "search" button but also prevents overlapping calls while typing.
- Checks `response.ok` to handle 404 for a creature that doesn't exist
- Resets the application when search input is set to blank to avoid having to write conditional statements into every variable
