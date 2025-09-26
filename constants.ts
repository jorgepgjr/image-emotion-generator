
import type { VariableOptions } from './types';

export const PROMPT_TEMPLATE = 'Photorealistic headshot, [sex], [age] years old, [ethnicity/race]. [desired_expression], soft lighting. Neutral gray background.';

export const VARIABLE_OPTIONS: VariableOptions = {
  sex: ['male', 'female'],
  age: ['12', '35', '50'],
  'ethnicity/race': ['white', 'black', 'asian', 'hispanic', 'middle eastern'],
  desired_expression: ['anger', 'disgust', 'fear', 'happiness', 'sad', 'surprise'],
};
