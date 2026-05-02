# Data Visualization Toolkit

The **Data Visualization Toolkit** is an interactive web-based tool designed for visualizing mathematical functions with customizable parameters. It allows users to experiment with various aspects of mathematical functions, such as amplitude, frequency, and phase. The live updates provide an engaging and intuitive way to explore mathematical concepts.

## Features

- **Real-Time Visualization**: Modify function parameters and see the changes immediately reflected on the canvas.
- **Dynamic Function Selection**: Choose between different mathematical functions like sine, cosine, and tangent.
- **Responsive Canvas**: The canvas dynamically resizes to fit the browser window, ensuring an optimal user experience across devices.
- **User-Friendly Interface**: Intuitive sliders and dropdown menus for adjusting parameters, with a clean and modern design.
- **Privacy Respect**: No user data is collected, stored, or transmitted. See our [Privacy Statement](privacy-statement.html) for more details.

## Technology Stack

This project utilizes the following technologies:

- [p5.js](https://p5js.org/) (v1.4.0) for canvas rendering and interactivity.
- HTML5 and CSS3 for structure and styling.

## Setup and Usage

### Requirements

To use the Data Visualization Toolkit, you need a modern web browser with JavaScript enabled. No additional software or installation is required.

### How to Run

1. Clone or download this repository to your local machine.
2. Open the `index.html` file in your preferred web browser.
3. You’ll see the main interface with the following components:
    - **Function Controls**: Adjust the function type, amplitude, frequency, and phase using the dropdown and sliders.
    - **Visualization Canvas**: Observe the plotted function as you make changes in real-time.
    - **Footer**: Contains a link to the Privacy Statement for the application.
4. Modify the function parameters to see the visualization update dynamically.

### Hosting on GitHub Pages

To make the Data Visualization Toolkit available online:
1. Fork this repository to your GitHub account.
2. Go to the repository settings on GitHub.
3. Under the "Pages" section, choose the branch to deploy (e.g., `main`) and set the folder to `root`.
4. Save the changes. Your application will be hosted at `https://<your-username>.github.io/data-visualization-toolkit`.

## How It Works

### Architecture

The toolkit consists of a single-page application with the following components:

- **HTML (index.html)**: The main structure of the application, including the canvas and user controls.
- **JavaScript (script.js)**: The core logic for rendering functions and handling user interactions. 
- **CSS (style.css)**: Provides a modern and responsive visual design for the application.

### Key Features

- **Real-Time Updates**: The `draw()` function in `script.js` dynamically redraws the canvas whenever the user updates the function parameters.
- **Canvas Resizing**: The app listens to window resize events and adjusts the canvas dimensions accordingly, ensuring the best possible experience on any screen size.

### Supported Functions

1. Sine
2. Cosine
3. Tangent

Each function’s behavior can be modified using the sliders for amplitude, frequency, and phase.

## Folder Structure

```
/
├── index.html        # Main HTML file
├── script.js         # JavaScript code for rendering and interactivity
├── style.css         # CSS styling for the app
├── README.md         # Project documentation (this file)
├── privacy-statement.html # Privacy statement
├── csp-directives.html     # Content Security Policy details
```

## Contributing

We welcome contributions to enhance the functionality and usability of this project. If you'd like to contribute:

1. Fork the repository.
2. Create a new branch for your feature or bug fix.
3. Commit your changes and push the branch to your fork.
4. Submit a pull request with a clear description of your changes.

Please make sure your contributions align with the project's vision of simplicity, clarity, and user-friendliness.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.

## Credits

This project was built using the following tools and libraries:

- [p5.js](https://p5js.org/): A JavaScript library for creative coding.
- Icon and design inspiration from open web resources.

## Contact

If you have any questions, feedback, or suggestions, feel free to reach out by opening an issue in the GitHub repository.

---

Thank you for using the **Data Visualization Toolkit**! We hope it helps you explore and understand mathematical functions in an intuitive and engaging way.