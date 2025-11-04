import type { Style } from './types';

export const IMAGE_STYLES: Style[] = [
  // --- Artistic Mediums ---
  {
    id: 'watercolor',
    name: 'Watercolor',
    prompt: 'Illustrate the image in a watercolor style, with an intensity level of {intensity} out of 100. A low intensity means soft and translucent, a high intensity means vibrant with visible brush strokes and color bleeding effects.',
    description: 'Soft, translucent painterly look.',
    parameters: [
      { id: 'intensity', name: 'Intensity', type: 'number', defaultValue: 50, min: 0, max: 100 }
    ]
  },
  {
    id: 'mandala',
    name: 'Mandala Art',
    prompt: 'Create a detailed, intricate mandala art design based on the subject. The design should have {segments}-fold rotational symmetry, with complex geometric patterns.',
    description: 'Intricate, symmetrical design.',
    parameters: [
      { id: 'segments', name: 'Symmetry Fold', type: 'number', defaultValue: 8, min: 3, max: 16 }
    ]
  },
  {
    id: 'thread-art',
    name: 'Continuous Thread Art',
    prompt: 'Recreate the image as a continuous single-line thread drawing, with a complexity of {complexity}/100. Low complexity is simple, high complexity is very intricate.',
    description: 'A single, unbroken line forms the art.',
    parameters: [
      { id: 'complexity', name: 'Complexity', type: 'number', defaultValue: 50, min: 0, max: 100 }
    ]
  },
  {
    id: 'stencil',
    name: 'Stencil Art',
    prompt: 'Transform the image into a {layers}-layer stencil art, using bold shapes and distinct color layers like a screen print.',
    description: 'Bold shapes like a screen print.',
    parameters: [
        { id: 'layers', name: 'Layers', type: 'number', defaultValue: 4, min: 2, max: 8 }
    ]
  },
  {
    id: 'papercraft',
    name: 'Papercraft',
    prompt: 'Reconstruct the image as a layered papercraft sculpture, with a detail level of {detail}/100. Low detail means simple folds and shapes, high detail means intricate cutouts, visible paper textures, and depth.',
    description: 'Layered, folded, and cut paper.',
    parameters: [
        { id: 'detail', name: 'Detail Level', type: 'number', defaultValue: 50, min: 0, max: 100 }
    ]
  },
  {
    id: 'marker-illustration',
    name: 'Marker Illustration',
    prompt: 'Redraw the image in a vibrant marker illustration style, with a stroke boldness of {boldness}/100. Low boldness means fine lines, high boldness means thick, heavy strokes.',
    description: 'Vibrant with visible strokes.',
    parameters: [
        { id: 'boldness', name: 'Stroke Boldness', type: 'number', defaultValue: 50, min: 0, max: 100 }
    ]
  },
  {
    id: 'risograph',
    name: 'Risograph',
    prompt: 'Apply a risograph print effect to the image, using a limited color palette (e.g., blue and red), with a grain and misregistration level of {effect}/100.',
    description: 'Halftone print with limited colors.',
    parameters: [
        { id: 'effect', name: 'Grain/Misalignment', type: 'number', defaultValue: 50, min: 0, max: 100 }
    ]
  },
  {
    id: 'comic-book',
    name: 'Comic Book',
    prompt: 'Transform this image into a vibrant, retro comic book panel. Use an ink weight of {inkWeight}/100 (low is thin, high is bold). Use halftones for shading, and a punchy color palette.',
    description: 'Pop-art style with bold lines.',
    parameters: [
        { id: 'inkWeight', name: 'Ink Weight', type: 'number', defaultValue: 50, min: 0, max: 100 }
    ]
  },
  {
    id: 'cartoon',
    name: 'Cartoon',
    prompt: 'Redraw this image in a friendly, modern cartoon style with a simplification level of {simplification}/100. Low simplification is more detailed, high simplification is more abstract and geometric.',
    description: 'A fun, animated look.',
    parameters: [
        { id: 'simplification', name: 'Simplification', type: 'number', defaultValue: 50, min: 0, max: 100 }
    ]
  },

  // --- Materials ---
  {
    id: 'porcelain',
    name: 'Porcelain',
    prompt: 'Render the main subject of the image as if it were a delicate porcelain figurine with a glossiness of {gloss}/100 (low is matte, high is very shiny).',
    description: 'Delicate, glossy figurine.',
    parameters: [
        { id: 'gloss', name: 'Glossiness', type: 'number', defaultValue: 60, min: 0, max: 100 }
    ]
  },
  {
    id: 'candy',
    name: 'Candy',
    prompt: 'Reimagine the image made entirely of colorful candy and sweets, with a color vibrancy of {vibrancy}/100.',
    description: 'Made of glossy, colorful sweets.',
    parameters: [
        { id: 'vibrancy', name: 'Vibrancy', type: 'number', defaultValue: 70, min: 0, max: 100 }
    ]
  },
  {
    id: 'bubbles',
    name: 'Bubbles',
    prompt: 'Encase the subject of the image within iridescent, translucent soap bubbles, with a bubble density of {density}/100 (low is few large bubbles, high is many small bubbles).',
    description: 'Iridescent and translucent spheres.',
    parameters: [
        { id: 'density', name: 'Density', type: 'number', defaultValue: 50, min: 0, max: 100 }
    ]
  },
  {
    id: 'crystals',
    name: 'Crystals',
    prompt: 'Transform the subject into a sparkling crystal sculpture with a facet complexity of {complexity}/100 (low is large simple facets, high is small intricate facets).',
    description: 'Sparkling, multifaceted gem.',
    parameters: [
        { id: 'complexity', name: 'Complexity', type: 'number', defaultValue: 60, min: 0, max: 100 }
    ]
  },

  // --- Photography Styles ---
  {
    id: 'high-key',
    name: 'High Key Photo',
    prompt: 'Convert the image into a high-key photograph, with an intensity of {intensity}/100. High intensity means brighter, more blown-out highlights, minimal shadows, and a clean, light background.',
    description: 'Bright with minimal shadows.',
    parameters: [
        { id: 'intensity', name: 'Intensity', type: 'number', defaultValue: 50, min: 0, max: 100 }
    ]
  },
  {
    id: 'low-key',
    name: 'Low Key Photo',
    prompt: 'Convert the image into a low-key photograph, with an intensity of {intensity}/100. High intensity means deeper, more dramatic shadows, a dark background, and selective lighting.',
    description: 'Dark and moody with dramatic shadows.',
    parameters: [
        { id: 'intensity', name: 'Intensity', type: 'number', defaultValue: 50, min: 0, max: 100 }
    ]
  },
  {
    id: 'low-angle',
    name: 'Low Angle Shot',
    prompt: 'Re-render the scene as if photographed from a low angle, with an extremity of {angle}/100. High extremity means a dramatic worm\'s-eye view, making the subject appear powerful and imposing.',
    description: 'Shot from below for a powerful look.',
    parameters: [
        { id: 'angle', name: 'Angle Extremity', type: 'number', defaultValue: 50, min: 0, max: 100 }
    ]
  },
  {
    id: 'high-angle',
    name: 'High Angle Shot',
    prompt: 'Re-render the scene as if photographed from a high angle, with an extremity of {angle}/100. High extremity means a dramatic bird\'s-eye view, making the subject appear smaller or more vulnerable.',
    description: 'Shot from above for a unique view.',
    parameters: [
        { id: 'angle', name: 'Angle Extremity', type: 'number', defaultValue: 50, min: 0, max: 100 }
    ]
  },
  {
    id: 'extreme-closeup',
    name: 'Extreme Close-Up',
    prompt: 'Capture the image as an extreme close-up shot, with a zoom level of {zoom}/100. High zoom means a macro-level focus on a specific, intricate detail with a very shallow depth of field.',
    description: 'Focus on an intricate detail.',
    parameters: [
        { id: 'zoom', name: 'Zoom Level', type: 'number', defaultValue: 50, min: 0, max: 100 }
    ]
  },
  {
    id: 'low-shutter',
    name: 'Low Shutter Speed',
    prompt: 'Recreate the image with the effect of a low shutter speed, with a motion blur amount of {blur}/100. High amount means long exposure and heavy light trails.',
    description: 'Captures motion blur and light trails.',
    parameters: [
        { id: 'blur', name: 'Motion Blur', type: 'number', defaultValue: 50, min: 0, max: 100 }
    ]
  },
  {
    id: 'bokeh',
    name: 'Bokeh Photography',
    prompt: 'Re-render the photograph with a beautiful bokeh effect in the background, with a blur amount of {blur}/100. High amount means very soft, out-of-focus orbs of light.',
    description: 'Soft, blurry background lights.',
    parameters: [
        { id: 'blur', name: 'Blur Amount', type: 'number', defaultValue: 60, min: 0, max: 100 }
    ]
  },

  // --- Lighting ---
  {
    id: 'natural-light',
    name: 'Natural Lighting',
    prompt: 'Enhance the image with beautiful natural lighting, with a light softness of {softness}/100. Low softness is direct sunlight, high softness is soft, diffused overcast light.',
    description: 'Soft, beautiful daylight.',
    parameters: [
        { id: 'softness', name: 'Softness', type: 'number', defaultValue: 50, min: 0, max: 100 }
    ]
  },
  {
    id: 'volumetric-light',
    name: 'Volumetric Lighting',
    prompt: 'Add dramatic volumetric lighting to the scene, with a beam intensity of {intensity}/100. High intensity means strong, defined god rays cutting through haze or dust.',
    description: 'Visible "god rays" of light.',
    parameters: [
        { id: 'intensity', name: 'Beam Intensity', type: 'number', defaultValue: 50, min: 0, max: 100 }
    ]
  },
  {
    id: 'neon-light',
    name: 'Neon Lighting',
    prompt: 'Illuminate the image with vibrant, glowing neon lights, with a glow intensity of {glow}/100. High intensity means a bright, blooming effect, casting colorful reflections.',
    description: 'Glowing, futuristic neon glow.',
    parameters: [
        { id: 'glow', name: 'Glow Intensity', type: 'number', defaultValue: 60, min: 0, max: 100 }
    ]
  },
  {
    id: 'golden-hour',
    name: 'Golden Hour',
    prompt: 'Bathe the image in the light of the golden hour, with a warmth level of {warmth}/100. High warmth means deep, saturated orange and red magical light.',
    description: 'Warm, soft, pre-sunset light.',
    parameters: [
        { id: 'warmth', name: 'Warmth', type: 'number', defaultValue: 70, min: 0, max: 100 }
    ]
  },
  {
    id: 'light-shadow',
    name: 'Light and Shadow',
    prompt: 'Emphasize the interplay of light and shadow in the image, creating a contrast level of {contrast}/100. High contrast means dramatic, hard-edged shadows.',
    description: 'High contrast, dramatic shadows.',
    parameters: [
        { id: 'contrast', name: 'Contrast', type: 'number', defaultValue: 60, min: 0, max: 100 }
    ]
  },

  // --- Color and Palette ---
  {
    id: 'cool-tones',
    name: 'Cool Tones',
    prompt: 'Shift the color palette of the image to cool tones, with an intensity of {intensity}/100, emphasizing blues, greens, and purples for a calm or somber mood.',
    description: 'Emphasizes blues and greens.',
    parameters: [
        { id: 'intensity', name: 'Intensity', type: 'number', defaultValue: 70, min: 0, max: 100 }
    ]
  },
  {
    id: 'warm-tones',
    name: 'Warm Tones',
    prompt: 'Shift the color palette of the image to warm tones, with an intensity of {intensity}/100, emphasizing reds, oranges, and yellows for a cozy and energetic feel.',
    description: 'Emphasizes reds and yellows.',
    parameters: [
        { id: 'intensity', name: 'Intensity', type: 'number', defaultValue: 70, min: 0, max: 100 }
    ]
  },
  {
    id: 'pastels',
    name: 'Pastels',
    prompt: 'Recolor the image using a soft, dreamy pastel color palette with a softness/mutedness of {softness}/100.',
    description: 'Soft, muted, and dreamy colors.',
    parameters: [
        { id: 'softness', name: 'Softness', type: 'number', defaultValue: 70, min: 0, max: 100 }
    ]
  },
  {
    id: 'vibrant',
    name: 'Vibrant Colors',
    prompt: 'Boost the colors in the image to be extremely vibrant, with a saturation boost of {saturation}/100.',
    description: 'Saturated and punchy colors.',
    parameters: [
        { id: 'saturation', name: 'Saturation', type: 'number', defaultValue: 70, min: 0, max: 100 }
    ]
  },
  {
    id: 'b&w',
    name: 'Black & White',
    prompt: 'Convert this image to an artistic black and white photograph with a contrast level of {contrast}/100. Low contrast has many grey tones, high contrast has deep blacks and bright whites.',
    description: 'Classic monochrome elegance.',
    parameters: [
        { id: 'contrast', name: 'Contrast', type: 'number', defaultValue: 50, min: 0, max: 100 }
    ]
  },

  // --- Miscellaneous & Utility ---
  {
    id: 'remove-bg',
    name: 'Remove Background',
    prompt: 'Isolate the main subject of this image and remove the background completely, replacing it with a transparent one.',
    description: 'Isolate the main subject.'
  },
  {
    id: 'silhouette',
    name: 'Silhouette Image',
    prompt: 'Create a stark, black silhouette of the main subject against a pure white background. All internal details of the subject should be lost, leaving only its outer contour.',
    description: 'Creates a stark black silhouette.'
  },
  {
    id: 'vintage',
    name: 'Vintage Photo',
    prompt: 'Give this image a vintage photograph effect, with an aging effect of {aging}/100. High aging means more yellow tint, faded colors, reduced contrast, and film grain.',
    description: 'A nostalgic, faded look.',
    parameters: [
        { id: 'aging', name: 'Aging Effect', type: 'number', defaultValue: 60, min: 0, max: 100 }
    ]
  }
];