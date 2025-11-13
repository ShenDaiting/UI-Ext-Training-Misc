# Flex misc Extension

This project provides the **Flex misc Extension**, used with flex

## Prerequisites

Before setting up the project, ensure you have the following installed:

- [node.js](https://nodejs.org/) (v20.x)
- [pnpm](https://pnpm.io/) (v9.5.x)

## Installation

### Step 1: Clone the Repository

This will use the Node.js version specified in the .nvmrc file.

### Step 2: Install Dependencies

```
pnpm install
```

### Step 3: Set Up Environment Variables

Copy `.env.example` files to `.env`

### Step 4: Set Up Personal Access Token

To download private packages makes sure to set your [Personal Access Token
(PAT)](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens) (classic)
from github with this command in terminal:

```
export GITHUB_TOKEN='YOUR_GITHUB_TOKEN'
```

Please make sure at least the `read:packages` permission is checked for the token.

## Development

### Develop

To develop, run the following command:

```
pnpm dev
```

### Build

To build extension, run the following command:

```
pnpm build
```
