import path from 'node:path';
import { readFile } from 'node:fs/promises';
import { Router, Response } from 'express';

interface Plan {
  id: string;
  tool: 'copilot' | 'cursor' | 'claude-code' | 'windsurf';
  name: string;
  priceUsd: number;
  billingPeriod: 'monthly' | 'annual';
  features: string[];
  limits?: string;
}

interface PlansFile {
  generatedAt: string;
  plans: Plan[];
}

const plansRouter = Router();
const plansFilePath = path.resolve(__dirname, '..', '..', '..', 'public', 'data', 'plans.json');

const sendInternalError = (response: Response, message: string, error: unknown) => {
  if (error instanceof Error) {
    console.error(message, { error: error.message });
  } else {
    console.error(message, { error });
  }

  response.status(500).json({
    error: 'Internal server error',
    message,
  });
};

const readPlansFile = async (): Promise<PlansFile> => {
  const fileContent = await readFile(plansFilePath, 'utf-8');
  const parsedContent = JSON.parse(fileContent) as PlansFile;

  if (!parsedContent || !Array.isArray(parsedContent.plans)) {
    throw new Error('Plans file has an invalid structure');
  }

  return parsedContent;
};

plansRouter.get('/plans', async (_request, response) => {
  try {
    const { plans, generatedAt } = await readPlansFile();
    response.json({ generatedAt, plans });
  } catch (error) {
    sendInternalError(response, 'Failed to load plans file', error);
  }
});

export default plansRouter;

