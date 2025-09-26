import type { VariableOptions } from './types';

export const PROMPT_TEMPLATE = 'Photorealistic headshot, [sex], [age] years old, [ethnicity/race]. [desired_expression], soft lighting. Neutral gray background.';

export const MODEL_OPTIONS: string[] = ['imagen-4.0-generate-001', 'gemini-2.5-flash-image-preview'];

export const MODEL_DISPLAY_NAMES: { [key: string]: string } = {
  'imagen-4.0-generate-001': 'Imagen 4',
  'gemini-2.5-flash-image-preview': 'Nano Banana',
};

export const VARIABLE_OPTIONS: VariableOptions = {
  sex: ['male', 'female'],
  age: ['12', '35', '50'],
  'ethnicity/race': ['white', 'black', 'asian', 'hispanic', 'middle eastern'],
  desired_expression: ['anger', 'disgust', 'fear', 'happiness', 'sad', 'surprise'],
  model: MODEL_OPTIONS,
};

// Cost calculation constants
export const COST_PER_IMAGE_IMAGEN_4 = 0.04;
export const NANO_BANANA_INPUT_COST_PER_MILLION_TOKENS = 0.3;
export const NANO_BANANA_OUTPUT_COST_PER_IMAGE = 0.038;