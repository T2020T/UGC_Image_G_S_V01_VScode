# UGC Image Style Generator - Development Roadmap

This document outlines the development journey and key feature implementation stages for the UGC Image Style Generator application.

---

### **Version 1.0: Core Image Styling (Initial Release)**

*   **Objective:** Create a functional web application for applying AI-powered artistic styles to user-provided images.
*   **Key Features:**
    *   **Image Input:** Users can upload an image from their device or provide a direct image URL.
    *   **Predefined Styles:** A curated list of styles is available for users to choose from (e.g., Black & White, Comic Book, Remove Background).
    *   **AI Generation:** Utilizes the Google Gemini API (`gemini-2.5-flash-image`) to process the source image and the style prompt, generating a new, stylized image.
    *   **Result Display:** The original image and the generated variations are displayed clearly to the user.
    *   **UI/UX:** A clean, two-column layout with controls on the left and results on the right.
*   **Technology Stack:**
    *   React with TypeScript
    *   Tailwind CSS for styling
    *   `@google/genai` for API interaction

---

### **Version 1.1: Expanding Creative Control**

*   **Objective:** Empower users with more creative freedom beyond the predefined styles.
*   **Key Features:**
    *   **Text-to-Image Generation:** Introduced a new mode allowing users to generate images directly from a text prompt, without needing a source image.
    *   **Custom Styles:** Users can now define their own style modifications by typing a text prompt (e.g., "in a watercolor style," "add a party hat"). These are saved for the session and can be applied like any predefined style.
*   **UI/UX Updates:**
    *   Added a toggle switch to seamlessly move between "Edit Image" and "Generate from Text" modes.
    *   Integrated an input field and an "Add" button in the style selection panel for creating custom styles.

---

### **Version 1.2: Enhancing Reproducibility and Organization**

*   **Objective:** Give users more control over the generation process and improve the clarity of the results display.
*   **Key Features:**
    *   **Generation Seed:** An optional "Seed" input was added. Using the same prompt and seed value allows for reproducible image generation, which is crucial for consistency.
*   **UI/UX Updates:**
    *   The results area was restructured to differentiate between a base generated image (from a text prompt without styles) and "Styled Variations." This provides a more logical and organized presentation of the output.

---

### **Version 1.3: Introducing Vector Graphics**

*   **Objective:** Add the capability to generate scalable vector graphics (SVGs) from the generated images.
*   **Key Features:**
    *   **SVG Generation:** A "Generate SVG" option was added to each generated image card.
    *   **Multi-Model Approach:** This feature uses a different Gemini model (`gemini-2.5-flash`) better suited for code and text generation. It is prompted to interpret the image's description and output clean SVG code.
    *   **SVG Download:** The generated SVG code is blobbed and made available for direct download.
*   **UI/UX Updates:**
    *   A new button and loading state were added to the image card's hover menu.
    *   Error handling was implemented for the SVG generation process.
---

### **Version 1.4: Aspect Ratio Control for Generation**

*   **Objective:** Provide users with more control over the dimensions of their generated images.
*   **Key Features:**
    *   **Aspect Ratio Selection:** When using the "Generate from Text" mode, users can now select from a list of common aspect ratios (1:1, 16:9, 9:16, 4:3, 3:4).
    *   **Model Update:** Text-to-image generation is now powered by the `imagen-4.0-generate-001` model to support this feature, resulting in potentially higher quality base images.
*   **UI/UX Updates:**
    *   Added a simple, easy-to-use aspect ratio selector in the generation panel.
---

### **Future Considerations (Potential Roadmap Items)**

*   **Inpainting/Outpainting:** Allow users to mask areas of an image to modify or expand upon.
*   **Style Strength:** Add a slider to control the intensity of the applied style.
*   **Generation History:** Save a history of generated images and their settings for the user's session.
*   **Batch Processing:** Allow users to upload multiple images or apply multiple styles in a single batch operation.