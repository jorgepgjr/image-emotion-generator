
import React, { useState, useCallback } from 'react';
import { GoogleGenAI, Modality } from '@google/genai';
import { PROMPT_TEMPLATE, VARIABLE_OPTIONS } from './constants';
import type { Variables } from './types';
import Header from './components/Header';
import ControlsPanel from './components/ControlsPanel';
import ImageDisplay from './components/ImageDisplay';

const App: React.FC = () => {
  const [variables, setVariables] = useState<Variables>({
    sex: VARIABLE_OPTIONS.sex[0],
    age: VARIABLE_OPTIONS.age[0],
    'ethnicity/race': VARIABLE_OPTIONS['ethnicity/race'][0],
    desired_expression: [VARIABLE_OPTIONS.desired_expression[3]], // Default to 'happiness'
    model: VARIABLE_OPTIONS.model[0],
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [imageUrls, setImageUrls] = useState<{ url: string; expression: string }[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleVariableChange = (variable: keyof Variables, value: string) => {
    setVariables(prev => ({ ...prev, [variable]: value }));
  };
  
  const handleExpressionChange = (expression: string, checked: boolean) => {
    setVariables(prev => {
      const currentExpressions = prev.desired_expression;
      let newExpressions;
      if (checked) {
        newExpressions = [...currentExpressions, expression];
      } else {
        newExpressions = currentExpressions.filter(exp => exp !== expression);
      }
      // Ensure at least one expression is selected
      if (newExpressions.length === 0) {
        return prev;
      }
      return { ...prev, desired_expression: newExpressions };
    });
  };

  const generatePrompt = useCallback((): string => {
    let prompt = PROMPT_TEMPLATE
      .replace('[sex]', variables.sex)
      .replace('[age]', variables.age)
      .replace('[ethnicity/race]', variables['ethnicity/race']);
      
    const expressionText = variables.desired_expression.length > 1 
      ? `(${variables.desired_expression.join(', ')})`
      : variables.desired_expression[0] || '';

    return prompt.replace('[desired_expression]', expressionText);
  }, [variables]);

  const handleGenerateImage = async () => {
    setIsLoading(true);
    setImageUrls([]);
    setError(null);

    try {
      if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set.");
      }
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

      const prompts = variables.desired_expression.map(expression => ({
        prompt: PROMPT_TEMPLATE
          .replace('[sex]', variables.sex)
          .replace('[age]', variables.age)
          .replace('[ethnicity/race]', variables['ethnicity/race'])
          .replace('[desired_expression]', expression),
        expression: expression,
      }));
      
      let imagePromises;

      if (variables.model === 'imagen-4.0-generate-001') {
        imagePromises = prompts.map(p => 
          ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: p.prompt,
            config: {
              numberOfImages: 1,
              outputMimeType: 'image/png',
              aspectRatio: '1:1',
            },
          }).then(response => ({ response, expression: p.expression, isImagen4: true }))
        );
      } else if (variables.model === 'gemini-2.5-flash-image-preview') {
          imagePromises = prompts.map(p => 
            ai.models.generateContent({
              model: 'gemini-2.5-flash-image-preview',
              contents: { parts: [{ text: p.prompt }] },
              config: {
                  responseModalities: [Modality.IMAGE, Modality.TEXT],
              },
            }).then(response => ({ response, expression: p.expression, isImagen4: false }))
          );
      } else {
          setError("Invalid model selected.");
          setIsLoading(false);
          return;
      }


      const results = await Promise.allSettled(imagePromises);

      const successfulImages: { url: string; expression: string }[] = [];
      const failedCount = results.filter(r => r.status === 'rejected').length;

      results.forEach(result => {
        if (result.status === 'fulfilled') {
          const { response, expression, isImagen4 } = result.value;
          if (isImagen4) {
             if (response.generatedImages && response.generatedImages.length > 0) {
              const base64ImageBytes = response.generatedImages[0].image.imageBytes;
              successfulImages.push({
                url: `data:image/png;base64,${base64ImageBytes}`,
                expression: expression,
              });
            }
          } else { // Nano Banana
            const imagePart = response.candidates?.[0]?.content?.parts.find(part => part.inlineData);
            if (imagePart && imagePart.inlineData) {
              const base64ImageBytes = imagePart.inlineData.data;
              successfulImages.push({
                url: `data:${imagePart.inlineData.mimeType};base64,${base64ImageBytes}`,
                expression: expression,
              });
            }
          }
        }
      });
      
      setImageUrls(successfulImages);
      
      if (failedCount > 0) {
        setError(`Failed to generate ${failedCount} image(s). Please check your connection or prompt and try again.`);
      }

    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred during image generation.";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-100 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <Header />
      <main className="w-full max-w-6xl flex flex-col lg:flex-row gap-8 mt-8">
        <ControlsPanel
          variables={variables}
          variableOptions={VARIABLE_OPTIONS}
          onVariableChange={handleVariableChange}
          onExpressionChange={handleExpressionChange}
          onGenerate={handleGenerateImage}
          isLoading={isLoading}
          currentPrompt={generatePrompt()}
        />
        <ImageDisplay
          images={imageUrls}
          isLoading={isLoading}
          error={error}
          variables={variables}
        />
      </main>
    </div>
  );
};

export default App;
