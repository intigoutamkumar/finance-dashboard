# Finance Dashboard UI

## Overview

This project is a simple finance dashboard that I built as part of a frontend assignment. The goal was to create a clean and easy-to-use interface where users can view their financial data and understand spending patterns.

---

## Features

* Summary cards showing Income, Expenses, and Balance
* Line chart to view trends over time
* Pie chart to understand spending categories
* Transactions table with date, amount, category, and type
* Search and sorting functionality
* Role-based UI (Viewer and Admin)
* Admin can add new transactions
* Basic insights like total expenses and top spending category
* Responsive layout for different screen sizes

---

## Tech Stack

* React (Vite)
* Tailwind CSS
* Recharts

---

## Approach

I tried to keep the design simple and readable. I broke the UI into small reusable components like cards, charts, and tables.

For state management, I used React Context API to manage transactions, filters, and role switching.

The idea was to focus more on usability and clarity rather than making it overly complex.

---

## Role-Based Behavior

The application has two roles:

* Viewer → Can only see the data
* Admin → Can add transactions

This is handled using conditional rendering on the frontend.

---

## Setup

1. Clone the repository
2. Run `npm install`
3. Run `npm run dev`
4. Open `http://localhost:5173`

---

## Future Improvements

* Edit and delete transactions
* Store data in local storage
* Add better filtering options
* Improve UI with animations

---

## Final Note

This project helped me practice building structured UI components and managing state effectively in a React application.
