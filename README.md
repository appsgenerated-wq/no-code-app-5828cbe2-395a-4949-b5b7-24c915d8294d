# DonutHub - A Manifest-Powered React App

Welcome to DonutHub, a web application for bakers to showcase and manage their delicious donut creations. This project is a complete, full-stack application built using React for the frontend and Manifest as the sole backend solution.

## Features

- **User Authentication**: Bakers can sign up and log in to manage their account.
- **Donut Management (CRUD)**: Authenticated bakers can create, read, update, and delete their donut listings.
- **Image Uploads**: Bakers can upload photos for each donut, powered by Manifest's built-in file storage.
- **Public Menu**: All visitors can view the list of available donuts.
- **Ownership Policies**: A baker can only edit or delete the donuts they have created.
- **Auto-Generated Admin Panel**: A complete admin interface is available for managing all data, including users and donuts.

## Tech Stack

- **Backend**: Manifest (Declarative, YAML-based backend)
- **Frontend**: React (with Vite)
- **API Communication**: Manifest SDK (`@mnfst/sdk`)
- **Styling**: Tailwind CSS

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd donuthub
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables:**

    The Manifest backend is deployed automatically. You don't need to run a local backend server. The frontend connects to this live backend.

4.  **Run the application:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

### Using the App

- **Demo User**: Click the 'Login as Demo Baker' button to log in with a pre-configured user (`baker@donuthub.com` / `password`).
- **Admin Panel**: Access the admin panel at the provided URL. Log in with `admin@manifest.build` / `admin` to manage all data.
