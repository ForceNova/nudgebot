// Tests pour le module assistant NudgeBot

const NudgeBot = require('../src/core/assistant');

describe('NudgeBot Assistant', () => {
  let bot;

  beforeEach(() => {
    bot = new NudgeBot();
  });

  test('should initialize with correct properties', async () => {
    await bot.initialize();
    expect(bot.name).toBe('NudgeBot');
    expect(bot.version).toBe('1.0.0');
    expect(bot.capabilities.length).toBeGreaterThan(0);
  });

  test('should analyze query correctly', () => {
    const analysis = bot.analyzeQuery('Comment écrire du code JavaScript ?');
    expect(analysis.category).toBe('programmation');
    expect(analysis.length).toBe(35);
    expect(['simple', 'moyen', 'complexe']).toContain(analysis.complexity);
  });

  test('should detect tool requirements', () => {
    const tools1 = bot.detectToolRequirements('Crée un fichier README.md');
    expect(tools1).toContain('files');

    const tools2 = bot.detectToolRequirements('Push sur GitHub');
    expect(tools2).toContain('github');
  });

  test('should process request and return response', async () => {
    const result = await bot.processRequest('Aide-moi avec Python');
    expect(result).toHaveProperty('query');
    expect(result).toHaveProperty('analysis');
    expect(result).toHaveProperty('response');
    expect(result).toHaveProperty('timestamp');
    expect(result.assistant).toBe('NudgeBot');
  });

  test('should register and list tools', () => {
    const mockTool = {
      name: 'Test Tool',
      description: 'Tool for testing',
      capabilities: ['test']
    };

    bot.registerTool(mockTool);
    const tools = bot.getAvailableTools();
    
    expect(tools.length).toBe(1);
    expect(tools[0].name).toBe('Test Tool');
  });
});