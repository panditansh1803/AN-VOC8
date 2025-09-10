# AN-VOC8 - Advanced Legal RAG Agent

AN-VOC8 is a powerful, AI-driven platform designed for law students, advocates, and legal professionals. It combines a real-time chat interface for legal analysis with a suite of professional tools, including document analysis, case research, cost estimation, and more.

## Core Features

*   **Legal Analysis Chat**: A sophisticated Q&A system that provides in-depth legal analysis, case precedents from multiple jurisdictions, and detailed context on legal topics.
*   **Case Research**: An advanced search tool powered by Google Search to find relevant case laws and jurisprudence.
*   **Document Analysis**: Upload and analyze legal documents (`.txt` supported) to extract summaries, key entities, and citations.
*   **Functional Legal Tools**:
    *   **Cost Estimator**: AI-powered estimation of legal costs based on case type, location, and complexity.
    *   **Timeline Projector**: Projects case timelines with key legal stages.
    *   **Document Generator**: Creates templates for common legal documents like Demand Letters and NDAs.
*   **Analytics Dashboard**: A mock dashboard to visualize usage metrics and trends.
*   **System Management**: A panel displaying the real-time status of integrated services.

## Technology Stack

*   **Frontend**: React with TypeScript
*   **Styling**: Tailwind CSS
*   **AI**: Google Gemini API (`gemini-2.5-flash`)
*   **Deployment**: Vercel (Recommended)

---

## Getting Started: Local Setup & Deployment

Follow these instructions to run the project on your local machine and deploy it to the web so anyone can use it.

### Prerequisites

1.  **Node.js**: Ensure you have Node.js installed. You can download it from [nodejs.org](https://nodejs.org/).
2.  **Google Gemini API Key**:
    *   Go to the [Google AI Studio](https://aistudio.google.com/app/apikey) to get your API key.
    *   Click "**Create API key**" and copy the generated key.

---

### Part 1: Running the Project Locally

Running the project on your own computer is a great way to test it before sharing it with the world.

1.  **Download the Code**: Download the project files as a ZIP and extract them to a folder on your computer.

2.  **Open a Terminal**:
    *   **Windows**: Open the Start Menu, type `cmd` or `PowerShell`, and press Enter.
    *   **Mac/Linux**: Open the "Terminal" application.
    *   Navigate into the project folder using the `cd` command. For example: `cd Downloads/an-voc8-project`

3.  **Install Dependencies**: In your terminal, run the following command. This will download all the necessary libraries the project needs to run.
    ```bash
    npm install
    ```

4.  **Set Up Your API Key**:
    *   In the main project folder, create a new file named `.env`.
    *   Open the `.env` file and add your Google Gemini API key like this:
        ```
        VITE_API_KEY=YOUR_GEMINI_API_KEY_HERE
        ```
    *   Replace `YOUR_GEMINI_API_KEY_HERE` with the actual key you got from Google AI Studio.

5.  **Start the Application**: Run the following command in your terminal:
    ```bash
    npm run dev
    ```
    This will start the local development server. You can now view and interact with the application by opening the URL shown in the terminal (usually `http://localhost:5173`) in your web browser.

---

### Part 2: Deploying for Free with Vercel

Vercel is a platform that makes it incredibly easy to put your web projects online for free.

1.  **Create a GitHub Account**: If you don't have one, sign up for a free account at [GitHub.com](https://github.com/). GitHub is used to store your code online.

2.  **Create a New GitHub Repository**:
    *   On your GitHub dashboard, click the "**New**" button to create a new repository.
    *   Give it a name (e.g., `an-voc8-legal-agent`) and make it **Public**.
    *   Click "**Create repository**".

3.  **Upload Your Project to GitHub**:
    *   On your new repository's page, click the "**uploading an existing file**" link.
    *   Drag and drop all your project files (including the `.env` file for now, though we will configure it properly in Vercel) into the browser window.
    *   Click "**Commit changes**".

4.  **Sign Up for Vercel**:
    *   Go to [Vercel.com](https://vercel.com/) and click "**Sign Up**".
    *   Choose the "**Continue with GitHub**" option to link your GitHub account. This is the easiest way.

5.  **Import and Deploy Your Project**:
    *   After signing up, you will be on your Vercel dashboard. Click "**Add New...**" -> "**Project**".
    *   Find your GitHub repository (`an-voc8-legal-agent`) in the list and click "**Import**".
    *   Vercel will automatically detect that it's a Vite project. You don't need to change any build settings.

6.  **Configure the API Key in Vercel**:
    *   Expand the "**Environment Variables**" section.
    *   Add a new variable:
        *   **Name**: `VITE_API_KEY`
        *   **Value**: Paste your Google Gemini API key here.
    *   Click "**Add**". This securely stores your API key so the live application can use it.

7.  **Deploy!**
    *   Click the "**Deploy**" button.
    *   Vercel will now build and deploy your application. The process usually takes a minute or two.
    *   Once it's finished, you'll see a congratulations message and a link to your live website (e.g., `an-voc8-legal-agent.vercel.app`).

You can now share this link with anyone, and they can use your AN-VOC8 legal agent for free!
