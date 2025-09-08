import * as ComponentIndex from '../index';

describe('Components index', () => {
  it('exports all UI components', () => {
    expect(ComponentIndex.ErrorBoundary).toBeDefined();
    expect(ComponentIndex.LoadingSpinner).toBeDefined();
    expect(ComponentIndex.InlineLoader).toBeDefined();
  });

  it('exports all layout components', () => {
    expect(ComponentIndex.ResponsiveContainer).toBeDefined();
  });

  it('exports Mantine provider and core components', () => {
    expect(ComponentIndex.MantineProvider).toBeDefined();
    expect(ComponentIndex.createTheme).toBeDefined();
    expect(ComponentIndex.Button).toBeDefined();
    expect(ComponentIndex.Text).toBeDefined();
    expect(ComponentIndex.Title).toBeDefined();
    expect(ComponentIndex.Container).toBeDefined();
    expect(ComponentIndex.Box).toBeDefined();
    expect(ComponentIndex.Stack).toBeDefined();
    expect(ComponentIndex.Group).toBeDefined();
    expect(ComponentIndex.Center).toBeDefined();
    expect(ComponentIndex.Alert).toBeDefined();
    expect(ComponentIndex.Loader).toBeDefined();
    expect(ComponentIndex.Paper).toBeDefined();
    expect(ComponentIndex.Card).toBeDefined();
    expect(ComponentIndex.Grid).toBeDefined();
    expect(ComponentIndex.SimpleGrid).toBeDefined();
    expect(ComponentIndex.Flex).toBeDefined();
    expect(ComponentIndex.Space).toBeDefined();
    expect(ComponentIndex.Divider).toBeDefined();
  });

  it('exports notification components', () => {
    expect(ComponentIndex.notifications).toBeDefined();
    expect(ComponentIndex.Notifications).toBeDefined();
  });

  it('exported components are defined', () => {
    expect(ComponentIndex.ErrorBoundary).toBeDefined();
    expect(ComponentIndex.LoadingSpinner).toBeDefined();
    expect(ComponentIndex.InlineLoader).toBeDefined();
    expect(ComponentIndex.ResponsiveContainer).toBeDefined();
    expect(ComponentIndex.MantineProvider).toBeDefined();
    expect(ComponentIndex.createTheme).toBeDefined();
    expect(ComponentIndex.Button).toBeDefined();
    expect(ComponentIndex.Text).toBeDefined();
    expect(ComponentIndex.Title).toBeDefined();
    expect(ComponentIndex.Container).toBeDefined();
    expect(ComponentIndex.Box).toBeDefined();
    expect(ComponentIndex.Stack).toBeDefined();
    expect(ComponentIndex.Group).toBeDefined();
    expect(ComponentIndex.Center).toBeDefined();
    expect(ComponentIndex.Alert).toBeDefined();
    expect(ComponentIndex.Loader).toBeDefined();
    expect(ComponentIndex.Paper).toBeDefined();
    expect(ComponentIndex.Card).toBeDefined();
    expect(ComponentIndex.Grid).toBeDefined();
    expect(ComponentIndex.SimpleGrid).toBeDefined();
    expect(ComponentIndex.Flex).toBeDefined();
    expect(ComponentIndex.Space).toBeDefined();
    expect(ComponentIndex.Divider).toBeDefined();
    expect(ComponentIndex.notifications).toBeDefined();
    expect(ComponentIndex.Notifications).toBeDefined();
  });
});
