export type PluginButton = {
  id: string;
  label: string;
  run: () => void;
};

export type EditorPlugin = {
  id: string;
  buttons?: PluginButton[];
  onInit?: () => void;
};

const registry: EditorPlugin[] = [];

export function registerPlugin(plugin: EditorPlugin) {
  if (!registry.find(p => p.id === plugin.id)) {
    registry.push(plugin);
    plugin.onInit?.();
  }
}

export function getPluginButtons(): PluginButton[] {
  return registry.flatMap(p => p.buttons || []);
}