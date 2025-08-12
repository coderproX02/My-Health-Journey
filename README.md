# My Health Journey - Firebase Studio

This is a Next.js application built with Firebase Studio. It's a personal health and fitness tracking application designed to help users monitor their health journey through various trackers and AI-powered insights.

## Core Features

-   **Dashboard**: A central hub to view daily health metrics.
-   **AI Diet Planner**: Generates personalized weekly meal plans based on user preferences and goals.
-   **AI Workout Planner**: Creates tailored workout schedules.
-   **Aura Journal**: An intelligent journal that provides reflections and insights on your entries.
-   **Trackers**: Includes trackers for calories, workouts, steps, water, weight, and intermittent fasting.
-   **Health Calculators**: A suite of calculators for BMI, BMR, Body Fat, and more.

## Tech Stack

-   **Frontend**: Next.js with React & TypeScript
-   **Styling**: Tailwind CSS with ShadCN UI components
-   **Backend & Database**: Firebase (Firestore, Authentication)
-   **AI Integration**: Google's Generative AI models via Genkit

---

## Running Locally with Docker

This project is configured to run easily using Docker. This is the recommended way to run the app locally.

### Prerequisites

-   [Docker](https://www.docker.com/products/docker-desktop/) installed on your machine.

### Instructions

1.  **Clone the repository** to your local machine.

2.  **Navigate to the project directory** in your terminal.

3.  **Run the application** with a single command:
    ```bash
    docker-compose up
    ```
    This command will build the Docker image (if it's the first time) and start the application container.

4.  **View the app**: Once the build is complete and the server is running, open your web browser and go to:
    [http://localhost:3000](http://localhost:3000)

The application will be running, connected to the development Firebase project.
