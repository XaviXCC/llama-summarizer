#  Llama 3 AI Summarizer

##  Project Description

This project is a web-based AI text summarizer developed using Node.js and a locally hosted large language model (Llama 3). The application allows users to input an article and generate a concise summary using AI.

Instead of relying on paid cloud APIs, this project uses a local LLM via Ollama, ensuring zero API cost and enhanced data privacy.

---

##  Technologies Used

* Node.js (Backend server)
* Express.js (API handling)
* HTML, CSS, JavaScript (Frontend UI)
* Ollama (Local LLM runtime)
* Llama 3 (AI model)

---

##  Installation & Setup

### 1. Install Ollama

Download and install Ollama from:
https://ollama.com

Verify installation:

```
ollama --version
```

---

### 2. Download Llama 3 Model

```
ollama pull llama3
```

---

### 3. Start Ollama

```
ollama run llama3
```

---

### 4. Install Project Dependencies

Navigate to the project folder and run:

```
npm install
```

---

### 5. Run the Server

```
node server.js
```

You should see:

```
Server running at http://localhost:3000
```

---

### 6. Open the Web Application

Open your browser and go to:

```
http://localhost:3000
```

---

##  How to Use

1. Paste an article into the input box
2. Click the **Summarize** button
3. Wait a few seconds
4. The generated summary will appear below

---

##  Features

* AI-powered text summarization
* Simple and user-friendly web interface
* Local LLM (no API cost required)
* Fast response using Llama 3
* Clear and concise summaries

---

##  AI Implementation

This project uses a Generative AI approach for summarization. The backend sends user input to a locally hosted Llama 3 model via Ollama. The model processes the text and generates a concise summary, which is returned to the frontend.

---

##  Project Structure

```
llama-summarizer/
 ├── server.js
 ├── package.json
 ├── public/
 │    └── index.html
```

---

##  Testing

The application was tested by: Xiaowei Xue
Selected article: Microsoft. (2025). 2025 environmental sustainability report: Accelerating progress to 2030. 
https://www.microsoft.com/en-us/corporate-responsibility/sustainability/report/
Article was selected because of its clarity of structure, links of 'our approach' was straight and clear

* Inputting short and long articles
* Verifying summary accuracy
* Checking UI responsiveness
* Ensuring stable connection between frontend and backend

---

##  Group Members

1. Hassan Sharif Abbud Gonzalez – 301451853
2. Mario Andres Acevedo Pico - 301451137
3. Xiaowei Xue – 300579496

---

##  Notes

* Ensure Ollama is running before starting the server
* The model may take a few seconds to generate results
* Internet connection is not required after model installation

---
