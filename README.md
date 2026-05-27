# Browser Workflow Automation Extension

## About The Project

This project is a Chrome browser extension developed to automate repetitive tasks performed on websites.

Many times users have to repeatedly perform the same actions like:

- logging in,
- filling forms,
- submitting data,
- downloading reports,
- or entering similar information again and again.

The main aim of this project is to reduce manual effort by recording user actions once and replaying them automatically whenever needed.

The extension includes a "Follow Me" mode which records user interactions on a website such as clicks, typing, navigation, and button actions. These recorded actions are saved as workflows and can later be executed automatically.

The project also supports dynamic input data using Excel or CSV files. This allows the same workflow to run multiple times with different input values.

## For security and ethical reasons, the system does not bypass CAPTCHA or OTP verification. Whenever such verification appears, the automation pauses and waits for the user to complete the verification manually before continuing.

# Features

- Record browser actions
- Replay saved workflows
- Automatic form filling
- Excel/CSV based data input
- Human verification support for CAPTCHA/OTP
- Reusable workflow templates
- Error handling and retry support
- Import/export workflows
- Basic analytics dashboard

---

# How It Works

## Step 1: Start Recording

The user enables the "Follow Me" mode.
The extension starts recording:

- clicks
- typing
- page navigation
- form interactions

---

## Step 2: Save Workflow

The recorded actions are stored as a workflow.
Example:

```text
Open website
Login
Fill form
Submit form
Download report
```

---

## Step 3: Import Input Data

The user can upload:

- Excel file
- CSV file
- JSON data
  Example:
  | username | password | comment |
  |----------|----------|----------|
  | user1 | pass1 | hello |
  | user2 | pass2 | good work |

---

## Step 4: Replay Automation

## The extension automatically performs the saved actions using the provided data.

## Step 5: Human Verification

If CAPTCHA or OTP appears:

- automation pauses,
- user completes verification manually,
- automation resumes automatically.

---

# Technologies Used

- JavaScript
- HTML
- CSS
- Chrome Extension APIs
- Manifest V3
- SheetJS Library

---

# Project Structure

```text
browser-automation-extension/
│
├── manifest.json
├── README.md
│
├── background/
├── content-scripts/
├── popup/
├── workflows/
├── parser/
├── storage/
└── dashboard/
```

---

# Main Modules

## Workflow Recorder

Records browser actions performed by the user.

## Replay Engine

Executes saved workflows automatically.

## Data Parser

Reads Excel and CSV input files.

## Verification Handler

Pauses automation during CAPTCHA or OTP verification.

## Workflow Manager

## Stores and manages saved workflows.

# Example Use Cases

- Academic portal automation
- Attendance form filling
- Repetitive data entry
- Report downloading
- Internal workflow automation

---

# Future Improvements

Possible future improvements for the project:

- AI-based workflow suggestions
- Voice command support
- Drag-and-drop workflow builder
- Cross-browser support
- Cloud synchronization

---

# Installation

## Step 1

Download or clone the project.

```bash
git clone https://github.com/pi/browser-automation-extension.git
```

---

## Step 2

Open Chrome browser and go to:

```
chrome://extensions
```

---

## Step 3

Enable:

- Developer Mode

---

## Step 4

Click:

- Load Unpacked
  Then select the project folder.

---

# Notes

This project is developed for educational and productivity purposes only.

## The extension is not designed to bypass website security systems or perform malicious automation.

# Author

Piyush Raj(Saffron)
