# Restaurant Checkout Program

This project is a modern restaurant checkout program developed using the Electron framework. It runs as a desktop application using JavaScript, CSS, and Bootstrap technologies.

## Features

- 🍽️ **Product Categories**: Meals, Beverages, Desserts, Salads
- 🔍 **Search and Filter**: Search by product name, filter by category
- 📝 **Ticket Management**: Add, change quantity, delete products
- 💰 **Automatic Calculation**: Calculate totals including VAT
- 💾 **Save**: Save invoices in JSON format
- 🖨️ **Print**: Print invoices as text files
- ⏰ **Real-Time Clock**: Live time display
- 🎨 **Modern Interface**: Responsive design with Bootstrap

## Installation

### Requirements
- Node.js (v14 or later)
- npm or yarn

### Steps

1. **Dependencies Install:**
```bash
npm install
```

2. **Run the application:**
```bash
npm start
```

3. **Create an exe file:**
```bash
npm run dist
```

## Usage

1. **Table and Waiter Information**: Enter the table number and waiter name in the right panel.
2. **Product Selection**: Select the desired product in the left panel.
3. **Quantity Setting**: Set the product quantity in the modal window.
4. **Ticket Management**: Edit and delete products in the right panel.
5. **Save/Print**: Save or print the ticket.

## File Structure

```
restaurant-ticket/
├── main.js # Electron main process
├── preload.js # Preload script
├── index.html # Main HTML file
├── styles.css # CSS styles
├── script.js # JavaScript functions
├── package.json # Project configuration
├── README.md # This file
└── tickets/ # Saved tickets (automatically generated)
```

## Technologies

- **Electron**: Desktop application framework
- **HTML5**: Structured markup
- **CSS3**: Styles and animations
- **JavaScript (ES6+)**: Interactive functions
- **Bootstrap 5**: Responsive UI framework
- **Font Awesome**: Icons

<img width="1366" height="768" alt="112" src="https://github.com/user-attachments/assets/4d688256-bd2d-49fa-ae8f-7073a26ccd08" />

