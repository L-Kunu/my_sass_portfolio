### About The Project

This project is an experimental mini Sass library built using **Vite** and compiled via **sass-embedded**.

I started this project to update the internal SASS library at my internship company. I needed it to complete an assignment: creating an interface with contact cards for customer information, designed to provide easier access and interaction for the customer support team.

I initially developed the project using Gulp. However, I transitioned the build pipeline to Vite because Gulp is a legacy automation tool that is largely unmaintained and no longer aligns with modern web development standards.

### The Deciding Factor for a New Alternative

While Gulp requires extensive manual task configuration to compile, minify, and concatenate SASS and CSS files, Vite provides a modern, fast, and configuration-light alternative out of the box. This made Vite the best-suited tool for the project.

### Variables

One of the beauties of SASS is that it allows us to create variables that we can reuse across different parts of our projects, keeping our styles consistent and easy to maintain.

### Partials

Partials allow us to separate segments of our code into individual files and import them into a main SCSS file (e.g., `index.scss`). This modular approach provides a much better overview of the codebase and significantly improves readability.

### Moving Forward

After successfully creating this prototype, I launched a completely new production project named **Berta Styles**. "Berta" is the name of the company's internal software system; aligning the library's name with the main software ensures uniformity and makes it much easier for future users to remember. The final implementation was a complete success!