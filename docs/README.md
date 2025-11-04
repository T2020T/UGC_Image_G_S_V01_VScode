# UGC Image Style Generator

Transform your images and ideas into stunning, stylized artwork with the power of Google's Gemini AI. This application provides a seamless interface for both editing existing images and generating new ones from text prompts, offering a vast library of artistic styles to ignite your creativity.

---

## Key Features

-   **Dual Modes:** Seamlessly switch between **Edit Image** and **Generate from Text** modes.
-   **Flexible Image Input:** Upload an image file directly from your device or paste an image URL to get started.
-   **Text-to-Image Generation:** Describe any scene or concept, and watch the AI bring it to life.
-   **Aspect Ratio Control:** Select the aspect ratio (Square, Widescreen, Portrait, etc.) for your text-to-image creations.
-   **Expansive Style Library:** Choose from dozens of pre-built styles across various categories like Artistic Mediums, Materials, Photography, Lighting, and Color Palettes.
-   **Custom Styles:** Don't see a style you want? Create your own by simply typing a descriptive prompt.
-   **Pin Your Favorites:** Pin your most-used styles to the top of the list for quick and easy access in future sessions.
-   **Vector SVG Generation:** Convert any generated raster image into a scalable, high-quality SVG vector graphic, perfect for logos, icons, and graphic design.
-   **Easy Downloads:** Download your creations in high-quality PNG format with a single click.
-   **Non-Destructive Workflow:** Your generation history is preserved. Applying new styles adds to your results without replacing previous creations.

---

## How to Use

1.  **Establish a Base Image:**
    -   In **"Edit Image"** mode, upload a file or paste a URL. This becomes your base image.
    -   In **"Generate from Text"** mode, write a prompt, select an **Aspect Ratio**, and click **"✨ Generate Base Image"**. This creates your initial image.
2.  **Select Styles:**
    -   Browse the categorized list of styles and click to select one or more.
    -   Hover over a style and click the **pin icon** to keep it at the top of the list.
    -   Add a **Custom Style** by typing in the input box and clicking "Add".
3.  **Apply Your Styles:**
    -   Click the **"🎨 Apply Style(s)"** button. The AI will apply your selected styles to your base image and add the new creations to the "Styled Variations" section.
4.  **View & Save Your Results:**
    -   All your results appear in the "Result" panel.
    -   Each image card has options to **Download** as a PNG or **Generate an SVG** version.

---

## Version History

### **v1.7.0** - *Generation Aspect Ratio Control*
-   **Feature:** Users can now select the aspect ratio (Square, Widescreen, Portrait, etc.) for images created using the "Generate from Text" mode.
-   **Tech:** Upgraded the text-to-image generation model to `imagen-4.0-generate-001` to support aspect ratios and improve output quality.

### **v1.6.0** - *Iterative Workflow*
-   **Workflow:** Reworked the core logic to be non-destructive. Users now generate a base image first, then apply styles to it.
-   **Workflow:** Applying new styles adds to the list of styled variations without removing previous ones, preserving history.
-   **UI/UX:** The interface is updated to reflect the new two-step process (Generate Base -> Apply Styles).
-   **UI/UX:** Results are now clearly separated into "Base Image" and "Styled Variations" sections.

### **v1.5.0** - *Style Organization & Pinning*
-   **Feature:** The "Remove Background" style is now always positioned at the top of the list for easy access.
-   **Feature:** Users can now pin their favorite styles. A pin icon appears on hover, and clicking it moves the style to the top of the list. Pinned styles are saved in `localStorage` and persist between sessions.

### **v1.4.0** - *Expanded Creative Palette*
-   **Feature:** Massively expanded the library of built-in styles, adding dozens of new options across categories like Artistic Mediums, Materials, Photography, Lighting, and Color.

### **v1.3.0** - *Vector Graphic Generation*
-   **Feature:** Added the ability to generate a scalable vector graphic (SVG) from any generated image. This uses a text-based model to interpret the image prompt and create SVG code.
-   **Feature:** Added a "Generate SVG" button with download functionality to each result card.

### **v1.2.0** - *Reproducibility & Organization*
-   **Feature:** Added a "Seed" input to allow for reproducible image generation.
-   **UI/UX:** Restructured the results display to separate the base generated image from its styled variations.

### **v1.1.0** - *Text-to-Image & Custom Styles*
-   **Feature:** Introduced "Generate from Text" mode, allowing users to create images from a text prompt.
-   **Feature:** Added the ability for users to create and apply their own custom style prompts.

### **v1.0.0** - *Initial Release*
-   **Feature:** Core application for uploading an image (file or URL) and applying a predefined set of artistic styles.
-   **Feature:** Display for original and generated images.
-   **Tech:** Built with React, TypeScript, and the Google Gemini API.